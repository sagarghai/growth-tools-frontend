# Growth Tools Frontend

Modern React frontend for Growth Tools - AI-powered content generation platform.

## Features

### 🎬 WhatsApp Mockup Generator
- Create realistic WhatsApp chat mockups
- Custom astrologer profiles and conversations
- Video export functionality

### 🖼️ AI Slideshow Generator  
- Generate slideshow videos from text prompts
- AI-powered image generation using Replicate
- Optional background audio support
- Multiple export formats

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better DX
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **ESLint** - Code linting and formatting

## Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with your backend API URL
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   - Go to http://localhost:5173
   - The app will hot-reload on changes

## Backend API

This frontend connects to the Growth Tools Backend API:
- Default: `http://localhost:3000`
- Configure via `VITE_API_URL` environment variable

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Route pages
├── hooks/         # Custom React hooks
├── utils/         # Utility functions
├── types/         # TypeScript types
└── styles/        # Global styles
```

## Environment Variables

```env
VITE_API_URL=http://localhost:3000
VITE_APP_TITLE=Growth Tools
```

## Deployment

1. **Build for production:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist/` folder** to your hosting platform
   - Vercel, Netlify, AWS S3, etc.

## Contributing

1. Follow the established TypeScript patterns
2. Run `npm run lint:fix` before committing
3. Ensure all components are properly typed
4. Write meaningful commit messages