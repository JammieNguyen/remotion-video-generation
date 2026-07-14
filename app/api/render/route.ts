import { NextRequest, NextResponse } from "next/server";
import path from "node:path";
import os from "node:os";
import fs from "node:fs";
import { bundle } from "@remotion/bundler";
import {
  ensureBrowser,
  renderMedia,
  selectComposition,
} from "@remotion/renderer";
import { COMPOSITION_ID } from "../../../remotion/constants";

// Remotion rendering relies on Node APIs + headless Chromium, so it must run
// on the Node.js runtime (not the Edge runtime).
export const runtime = "nodejs";
// Full-length renders can take a while; allow up to 5 minutes.
export const maxDuration = 300;
export const dynamic = "force-dynamic";

// Bundling the Remotion project is expensive, so cache it across requests.
let bundlePromise: Promise<string> | null = null;
function getServeUrl() {
  if (!bundlePromise) {
    bundlePromise = bundle({
      entryPoint: path.join(process.cwd(), "remotion", "index.ts"),
      // Static assets (fonts, xlsx, images) live in /public.
      publicDir: path.join(process.cwd(), "public"),
    });
  }
  return bundlePromise;
}

export async function POST(request: NextRequest) {
  let outputLocation: string | null = null;
  try {
    const inputProps = await request.json();

    // Downloads Chrome Headless Shell on first run (no-op afterwards).
    await ensureBrowser();

    const serveUrl = await getServeUrl();

    const composition = await selectComposition({
      serveUrl,
      id: COMPOSITION_ID,
      inputProps,
    });

    outputLocation = path.join(os.tmpdir(), `render-${Date.now()}.mp4`);

    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      outputLocation,
      inputProps,
    });

    const file = await fs.promises.readFile(outputLocation);

    return new NextResponse(new Uint8Array(file), {
      status: 200,
      headers: {
        "Content-Type": "video/mp4",
        "Content-Disposition": 'attachment; filename="advertisement.mp4"',
        "Content-Length": String(file.byteLength),
      },
    });
  } catch (error) {
    console.error("Error rendering video:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 },
    );
  } finally {
    if (outputLocation) {
      await fs.promises.unlink(outputLocation).catch(() => {});
    }
  }
}
