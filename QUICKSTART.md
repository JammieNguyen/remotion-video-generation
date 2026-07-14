# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Start Development Server

```bash
npm run dev
```

### Step 3: Open Your Browser

Navigate to: **http://localhost:3000**

---

## 🎯 Using the Application

### Left Panel: Video Parameters

1. **Language**: Choose between English, Traditional Chinese, or Simplified Chinese
2. **Voice Character**: Select Male or Female (for future TTS integration)
3. **Target Level**: Enter the target exchange rate (e.g., 97.10)
4. **Bullish Number**: Enter the bullish position rate (e.g., 94.00)
5. **Turn Neutral**: Enter the neutral threshold (e.g., 92.45)
6. **Subtitle**: Add custom text for the video footer (optional)

Click **"Update Preview"** to see your changes!

### Right Panel: Video Preview

- **Player Controls**: Play, pause, scrub through the timeline
- **Download Video**: Click to render the final video (placeholder for now)
- **Current Settings**: View all active parameters

---

## 📚 Quick Examples

### Example 1: English Video (Default)

```typescript
language: "en";
character: "MALE";
targetLevel: 97.1;
bullishNumber: 94.0;
turnNeutral: 92.45;
subtitle: "NZD/JPY bullish outlook for Q2 2026";
```

### Example 2: Traditional Chinese

```typescript
language: "tc";
character: "FEMALE";
targetLevel: 1.301;
bullishNumber: 1.354;
turnNeutral: 1.375;
subtitle: "英鎊兌美元看淡";
```

### Example 3: Simplified Chinese

```typescript
language: "cn";
character: "MALE";
targetLevel: 97.1;
bullishNumber: 94.0;
turnNeutral: 92.45;
subtitle: "新西兰元兑日元看涨";
```

---

## 🎬 Video Structure

Your video will have three parts:

1. **Title Screen** (~8 seconds)
   - Company branding
   - Currency pair introduction

2. **Analysis Screen** (~43 seconds)
   - Currency comparison
   - Bullish/bearish indicators
   - Your custom subtitle appears here

3. **Disclosure Screen** (~16 seconds)
   - Legal information
   - Company logo

**Total Duration**: ~66 seconds

---

## 🔧 Common Tasks

### Change Video Duration

Edit `EnglishAdvertisement.tsx`:

```typescript
const timingConfig = {
  firstFrameDuration: 250, // Increase for longer title
  secondFrameDuration: 1280, // Increase for longer analysis
  thirdFrameDuration: 480, // Increase for longer disclosure
};
```

### Add a New Language

1. Edit `app/components/composition/locales/translations.ts`
2. Add your language key and translations
3. Update the `Language` type
4. Add option to the language dropdown in `page.tsx`

### Modify Colors

Colors are defined in the components:

- **Primary Blue**: `#0c55a9`
- **Progress Bar Green**: `#15e64c`
- **Dark Footer**: `#292929`

---

## ⚠️ Troubleshooting

### Video doesn't load

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Animations are choppy

- Reduce browser zoom to 100%
- Close other tabs
- Check CPU usage

### Changes not updating

- Make sure you clicked "Update Preview"
- Try refreshing the page
- Check browser console for errors

---

## 📞 Need Help?

- **Documentation**: See `README.md` for full documentation
- **Technical Details**: See `IMPLEMENTATION.md` for implementation details
- **Project Status**: See `SUMMARY.md` for feature list

---

## 🎉 You're Ready!

Start customizing your financial advertisement videos now!
