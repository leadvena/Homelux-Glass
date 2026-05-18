# HomeLux Glass - Luxury Bilingual Website

A premium, bilingual (English & Arabic) mobile-first website for "HomeLux Glass", a high-end glass and mirror works company in the UAE.

## Features

- **Bilingual Support**: React Context-driven language switching (EN/AR).
- **RTL Support**: Automatic layout flipping and font switching for Arabic mode.
- **Luxury Aesthetic**: Midnight black and champagne gold palette with glassmorphism effects.
- **Multi-page Layout**: Dynamic routing for Home, Services, Gallery, About, and Contact.
- **Request Quote Form**: Fully bilingual form with validation and success state.
- **Mobile Optimized**: Responsive navigation and interactive floating contact buttons.
- **SEO & Schema**: Advanced JSON-LD for local business and bilingual alternate tags.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Deployment Steps (Vercel)

1. Connect your GitHub repository to Vercel.
2. The framework preset should be "Vite".
3. Add the following to your project settings if necessary:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Deploy.

## RTL Implementation Notes

The site uses a `LanguageContext` that dynamically updates the `dir` and `lang` attributes on the `<html>` element. 
- When `lang="ar"`, `dir="rtl"` is applied.
- Tailwind's `rtl:` variants and standard logical properties (e.g., `rtl:space-x-reverse`) are used to ensure smooth flipping of the UI.
- Arabic-specific fonts (Cairo) are loaded via Google Fonts and applied via CSS variables.
