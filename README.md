# FX Advertisement Video Generator

This is a Next.js + Remotion application that generates customizable financial advertisement videos based on the Standard Chartered FX template.

## Features

- **Multi-language Support**: English, Traditional Chinese, and Simplified Chinese
- **Customizable Parameters**:
  - Language selection (en/tc/cn)
  - Voice character (Male/Female)
  - Target Level (numeric)
  - Bullish Number (numeric)
  - Turn Neutral (numeric)
  - Custom subtitle for footer
- **Real-time Preview**: See changes instantly with Remotion Player
- **Video Rendering**: Download rendered videos (placeholder for server-side rendering)

## Project Structure

```
auto-render-remotion/
├── app/
│   ├── components/
│   │   ├── composition/
│   │   │   ├── locales/
│   │   │   │   ├── translations.ts      # Multi-language translations
│   │   │   │   └── LanguageContext.tsx  # Language context provider
│   │   │   └── icons/
│   │   │       ├── Retailer.tsx         # Animated retailer character
│   │   │       └── Icon1.tsx            # Standard Chartered logo
│   │   └── EnglishAdvertisement.tsx     # Main video composition
│   ├── page.tsx                         # Main application page
│   └── layout.tsx
├── package.json
└── README.md
```

## Installation

```bash
npm install
```

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Video Composition

The video composition consists of three main frames:

### Frame 1: Title Frame (0-250 frames)

- Displays the main title: "Standard Chartered Foreign Exchange AI Expert"
- Shows the currency pair (e.g., NZD/JPY)
- Animated text entrance effects

### Frame 2: Analysis Frame (235-1515 frames)

- Shows currency comparison with animated icons
- Displays bullish/bearish indicators
- Animated retailer character
- Custom footer with subtitle

### Frame 3: Disclosure Frame (1510-1990 frames)

- Standard Chartered logo animation
- Legal disclosure text
- Fade-out effects

## Customization

### Adding New Languages

Edit `app/components/composition/locales/translations.ts`:

```typescript
export const translations = {
  // ... existing languages
  es: {
    header: "Spanish header text",
    footer: "Spanish footer text",
    // ... other translations
  },
};

export type Language = "en" | "tc" | "cn" | "es";
```

### Modifying Timing

Edit the `timingConfig` object in `EnglishAdvertisement.tsx`:

```typescript
const timingConfig = {
  firstFrameStart: -5,
  firstFrameDuration: 250,
  secondFrameStart: 235,
  secondFrameDuration: 1280,
  thirdFrameStart: 1510,
  thirdFrameDuration: 480,
};
```

### Custom Animations

The composition uses Remotion's animation primitives:

- `useCurrentFrame()` - Get the current frame number
- `interpolate()` - Map frame ranges to values
- `spring()` - Create spring-based animations
- `Sequence` - Define time-based sequences

## Props Interface

```typescript
interface EnglishAdvertisementProps {
  language?: "en" | "tc" | "cn"; // Default: "en"
  character?: "MALE" | "FEMALE"; // Voice character (for future TTS)
  targetLevel?: number; // Target exchange rate
  bullishNumber?: number; // Bullish position rate
  turnNeutral?: number; // Neutral position rate
  subtitle?: string; // Custom footer text
}
```

## Rendering Videos

Currently, the "Download Video" button shows a placeholder alert. To implement actual video rendering:

1. Set up a server-side rendering endpoint using `@remotion/lambda` or `@remotion/renderer`
2. Update the `handleRender` function in `page.tsx` to call your API
3. Handle the download of the rendered video file

Example with Remotion renderer:

```typescript
// pages/api/render.ts
import { renderMedia } from "@remotion/renderer";

export default async function handler(req, res) {
  const { props } = req.body;

  const outputPath = await renderMedia({
    composition: EnglishAdvertisement,
    serveUrl: "http://localhost:3000",
    codec: "h264",
    inputProps: props,
  });

  // Send file to client
  res.download(outputPath);
}
```

## Dependencies

- **Next.js 16**: React framework
- **React 19**: UI library
- **Remotion 4**: Video rendering framework
- **@remotion/player**: In-browser video player
- **xlsx**: Excel file parsing
- **TailwindCSS 4**: Styling

## Notes

- Video duration: ~66 seconds (1990 frames at 30fps)
- Resolution: 1920x1080 (Full HD)
- The Excel file loading in the composition is optional and can be used for data-driven content
- All animations are frame-based and deterministic for consistent rendering

## License

UNLICENSED - Private project

## Credits

Based on the Standard Chartered Bank FX Advertisement template.
