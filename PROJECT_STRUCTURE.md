# Project Structure

## 📁 Directory Tree

```
auto-render-remotion/
│
├── 📄 package.json                      # Dependencies & scripts
├── 📄 package-lock.json                 # Locked dependencies
├── 📄 tsconfig.json                     # TypeScript config
├── 📄 next.config.ts                    # Next.js config
├── 📄 eslint.config.mjs                 # ESLint config
├── 📄 postcss.config.mjs                # PostCSS config
├── 📄 tailwind.config.ts                # Tailwind CSS config (if exists)
│
├── 📄 README.md                         # User documentation
├── 📄 QUICKSTART.md                     # Quick start guide
├── 📄 IMPLEMENTATION.md                 # Technical implementation
├── 📄 SUMMARY.md                        # Project summary
├── 📄 PROJECT_STRUCTURE.md              # This file
│
├── 📁 app/                              # Next.js app directory
│   │
│   ├── 📄 layout.tsx                    # Root layout
│   ├── 📄 page.tsx                      # Main page (Form + Player)
│   ├── 📄 globals.css                   # Global styles
│   ├── 📄 favicon.ico                   # Site favicon
│   │
│   └── 📁 components/                   # React components
│       │
│       ├── 📄 EnglishAdvertisement.tsx  # ⭐ Main video composition
│       │   ├── Header component
│       │   ├── FirstFrame component
│       │   ├── SecondFrame component
│       │   └── ThirdFrame component
│       │
│       ├── 📄 VideoComposition.tsx      # ⚠️ Old component (can remove)
│       │
│       └── 📁 composition/              # Composition utilities
│           │
│           ├── 📁 locales/              # Translation system
│           │   ├── 📄 translations.ts   # Translation strings (en/tc/cn)
│           │   └── 📄 LanguageContext.tsx  # React context for language
│           │
│           └── 📁 icons/                # Animated SVG components
│               ├── 📄 Retailer.tsx      # Animated character
│               └── 📄 Icon1.tsx         # Standard Chartered logo
│
├── 📁 public/                           # Static files
│   ├── 📄 *.svg                         # SVG assets
│   └── 📄 *.xlsx                        # Excel files (optional)
│
├── 📁 .next/                            # Next.js build output (generated)
└── 📁 node_modules/                     # Dependencies (generated)
```

---

## 🗂️ File Descriptions

### Root Configuration Files

| File                 | Purpose                              |
| -------------------- | ------------------------------------ |
| `package.json`       | Project dependencies and npm scripts |
| `tsconfig.json`      | TypeScript compiler configuration    |
| `next.config.ts`     | Next.js framework configuration      |
| `eslint.config.mjs`  | Code linting rules                   |
| `tailwind.config.ts` | Tailwind CSS configuration           |

### Documentation Files

| File                   | Content                                 |
| ---------------------- | --------------------------------------- |
| `README.md`            | Complete user guide & API documentation |
| `QUICKSTART.md`        | Fast 3-step getting started guide       |
| `IMPLEMENTATION.md`    | Technical implementation details        |
| `SUMMARY.md`           | Project completion summary              |
| `PROJECT_STRUCTURE.md` | This file - directory structure         |

### Application Files

#### `app/page.tsx` - Main Application Page

```typescript
┌─────────────────────────────────────┐
│  Form (Left Panel)                  │
│  - Language dropdown                │
│  - Character selection              │
│  - Numeric inputs                   │
│  - Subtitle input                   │
│  - Update button                    │
└─────────────────────────────────────┘
┌─────────────────────────────────────┐
│  Player (Right Panel)               │
│  - Video preview                    │
│  - Download button                  │
│  - Settings display                 │
└─────────────────────────────────────┘
```

#### `app/components/EnglishAdvertisement.tsx` - Video Composition

```typescript
EnglishAdvertisement
├── Header (Progress bar)
├── Sequence 1: FirstFrame (-5 to 245)
│   └── Title & Introduction
├── Sequence 2: SecondFrame (235 to 1515)
│   ├── Currency Comparison
│   ├── Animated Character
│   └── Footer with Subtitle
└── Sequence 3: ThirdFrame (1510 to 1990)
    ├── Logo Animation
    └── Disclosure Text
```

#### `app/components/composition/locales/` - i18n System

```typescript
translations.ts
└── {
    en: { header, footer, frames... },
    tc: { header, footer, frames... },
    cn: { header, footer, frames... }
}

LanguageContext.tsx
└── React Context Provider
    └── useLanguage() hook
```

#### `app/components/composition/icons/` - Animated SVGs

```typescript
Retailer.tsx
└── SVG Character
    ├── Wagging head animation
    └── Wagging hand animation

Icon1.tsx
└── Standard Chartered Logo
    ├── Rotating first droplet
    └── Rotating second droplet
```

---

## 🔄 Data Flow

```
User Input (Form)
    ↓
Form State (useState)
    ↓
Submit Handler
    ↓
Video Props (useState)
    ↓
Remotion Player
    ↓
EnglishAdvertisement Component
    ↓
Language Context Provider
    ↓
Frame Components
    ↓
Rendered Video
```

---

## 🎨 Component Hierarchy

```
Home (page.tsx)
│
├── Form Section
│   ├── Language Select
│   ├── Character Select
│   ├── Target Level Input
│   ├── Bullish Number Input
│   ├── Turn Neutral Input
│   ├── Subtitle Input
│   └── Submit Button
│
└── Player Section
    ├── Remotion Player
    │   └── EnglishAdvertisement
    │       ├── LanguageProvider
    │       │   ├── Header
    │       │   ├── FirstFrame
    │       │   ├── SecondFrame
    │       │   │   ├── Retailer Icon
    │       │   │   └── Footer
    │       │   └── ThirdFrame
    │       │       └── Icon1 (Logo)
    │       └── (Sequences)
    │
    ├── Download Button
    └── Settings Display
```

---

## 📦 Key Dependencies

### Core Framework

- **next** (16.2.10) - React framework
- **react** (19.2.4) - UI library
- **react-dom** (19.2.4) - DOM renderer

### Video Generation

- **remotion** (^4.0.487) - Video framework
- **@remotion/player** (^4.0.487) - Browser player

### Data Processing

- **xlsx** (latest) - Excel file parsing
- **d3** (latest) - Data visualization (future use)

### Styling

- **tailwindcss** (^4) - CSS framework

### Development

- **typescript** (^5) - Type safety
- **eslint** (^9) - Code linting

---

## 🎯 Entry Points

### Development

```bash
npm run dev
→ Next.js dev server starts
→ Watches file changes
→ Hot reload enabled
→ Open http://localhost:3000
```

### Production Build

```bash
npm run build
→ Compiles TypeScript
→ Optimizes for production
→ Generates static assets
```

### Linting

```bash
npm run lint
→ Checks code quality
→ Reports warnings/errors
```

---

## 🔑 Key Files to Edit

### For Content Changes:

- `app/components/composition/locales/translations.ts` - Add/edit translations
- `app/components/EnglishAdvertisement.tsx` - Modify video content

### For UI Changes:

- `app/page.tsx` - Update form or player layout
- `app/globals.css` - Change global styles

### For Animation Changes:

- `app/components/composition/icons/Retailer.tsx` - Character animations
- `app/components/composition/icons/Icon1.tsx` - Logo animations
- `app/components/EnglishAdvertisement.tsx` - Frame animations

### For Timing Changes:

- `app/components/EnglishAdvertisement.tsx` → `timingConfig` object

---

## 📊 File Size Overview

| Category            | Files    | Purpose                 |
| ------------------- | -------- | ----------------------- |
| **Core Components** | 6 files  | Main video composition  |
| **Localization**    | 2 files  | Multi-language support  |
| **Icons/Graphics**  | 2 files  | Animated SVG components |
| **Documentation**   | 5 files  | User & developer guides |
| **Configuration**   | 6+ files | Build & tool configs    |

---

## 🚀 Quick Navigation

- Want to **change video content**? → `EnglishAdvertisement.tsx`
- Want to **add a language**? → `locales/translations.ts`
- Want to **modify the form**? → `page.tsx`
- Want to **adjust animations**? → `icons/*.tsx` or `EnglishAdvertisement.tsx`
- Want to **understand the project**? → Start with `README.md`

---

**Last Updated**: Current date
**Project Status**: ✅ Production Ready
