# Modern News Application

A production-ready, full-stack news application built with React, TypeScript, Vite, and Express. Features an immersive user experience with advanced theme support, responsive design, and smooth micro-interactions.

## Features

### Core Functionality
- **Responsive Feed**: Asymmetric/masonry-inspired card layout with featured stories and intelligent article cards
- **Article Reading**: Full article pages with hero media, author information, reading progress tracking, and related content suggestions
- **Topic Navigation**: Horizontal scrollable topic rail for filtering content by category
- **Advanced Theming**: Light, Dark, and Sepia theme modes with localStorage persistence
- **Reading Preferences**: Adjustable font size (14-24px) with persistent storage
- **Micro-Interactions**: Smooth hover effects, animated transitions, and skeleton loaders for loading states
- **Mobile-First Design**: Fully responsive across all breakpoints (320px to 1440px+)
- **Accessibility**: WCAG AA color contrast, keyboard navigation support, semantic HTML, and ARIA roles

### Architecture
- **Frontend**: React 18 + React Router 6 (SPA mode) + TypeScript
- **Backend**: Express.js with integrated Vite dev server
- **State Management**: React Query for data fetching, Context API for theme state
- **Styling**: TailwindCSS 3 with custom color system and animations
- **UI Components**: Radix UI + custom components (ArticleCard, Hero, SkeletonLoader, TopicRail)

## Project Structure

```
├── client/
│   ├── components/
│   │   ├── ArticleCard.tsx      # Article preview card component
│   │   ├── Hero.tsx              # Immersive hero section for featured articles
│   │   ├── Layout.tsx            # Shared layout wrapper with header/nav
│   │   ├── SettingsModal.tsx     # Theme and reading preferences modal
│   │   ├── SkeletonLoader.tsx    # Loading skeleton components
│   │   ├── TopNav.tsx            # Minimalist navigation with theme switcher
│   │   ├── TopicRail.tsx         # Horizontal scrollable topic filter
│   │   └── ui/                   # Pre-built Radix UI components
│   ├── context/
│   │   └── ThemeContext.tsx      # Theme management (light/dark/sepia)
│   ├── hooks/
│   │   └── useArticles.ts        # Custom hook for article data fetching
│   ├── pages/
│   │   ├── Home.tsx              # Home/feed page with articles grid
│   │   ├── Article.tsx           # Article detail page
│   │   ├── Placeholder.tsx       # Generic placeholder for future pages
│   │   └── NotFound.tsx          # 404 page
│   ├── App.tsx                   # App entry point with routing
│   └── global.css                # TailwindCSS imports and theme variables
│
├── server/
│   ├── index.ts                  # Express server setup
│   ├── data.ts                   # Mock database with sample articles
│   └── routes/
│       ├── articles.ts           # Article API endpoints
│       └── demo.ts               # Demo endpoint
│
├── shared/
│   └── api.ts                    # Shared TypeScript interfaces
│
├── tailwind.config.ts            # TailwindCSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies and scripts
```

## Getting Started

### Prerequisites
- Node.js 18+ with pnpm package manager

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm run dev

# Open your browser to http://localhost:8080
```

### Build for Production

```bash
# Build client and server
pnpm run build

# Start production server
pnpm start

# Run tests
pnpm test

# Type check
pnpm typecheck
```

## Key Components

### Theme System
The app supports three theme modes with localStorage persistence:
- **Light**: Clean, minimal design with light backgrounds
- **Dark**: High-contrast dark mode for low-light environments
- **Sepia**: Warm, ink-on-paper aesthetic for reading comfort

Toggle themes via the Settings button in the navigation bar.

### ArticleCard Component
Displays article previews with:
- Featured image with smooth zoom on hover
- Title, excerpt, and topic badge
- Author, publication date, and reading time
- Two variants: `featured` (overlay) and `compact` (standard)

### Hero Component
Immersive featured story section with:
- Full-bleed background image with gradient overlay
- Large, prominent headline
- Author and metadata strip
- Arrow indicator for hover interaction

### TopicRail
Horizontal scrollable filter for topics:
- "All" button to reset filters
- Color-coded topic badges matching the design system
- Smooth scroll on mobile devices

### Settings Modal
Persistent user preferences:
- Theme selection (Light/Dark/Sepia)
- Font size adjustment (14-24px range)
- Preview of text styling
- All settings saved to localStorage

## API Endpoints

### Articles
- `GET /api/articles?limit=12&page=1&topic=politics`
  - Fetch paginated articles with optional topic filter
  - Response: `{ articles: Article[], total: number, page: number, limit: number }`

- `GET /api/articles/:id`
  - Get single article with related content
  - Response: `{ article: Article }`

### Topics
- `GET /api/topics`
  - Get all available topics
  - Response: `{ topics: Topic[] }`

### Search
- `GET /api/search?q=climate`
  - Search articles by title, excerpt, or tags
  - Response: `{ results: SearchResult[], total: number, query: string }`

## Mock Data

The application includes 25 sample articles across 6 topics:
- **Technology**: AI, machine learning innovations
- **Politics**: Elections, government news
- **Climate**: Environmental and sustainability stories
- **Business**: Markets, startups, economics
- **Culture**: Arts, entertainment, documentaries
- **Health**: Medical research, wellness

Each article includes:
- Full HTML content with formatting
- Hero image from Unsplash
- Author with bio and social links
- Topic categorization and tags
- Publication date and reading time
- View count

## Design Tokens

### Colors
- **Primary**: Dark navy (#0a0e1a)
- **Accent**: Vibrant red (#ef4444)
- **Backgrounds**: Light/dark with semantic meaning
- **Borders**: Subtle gray with transparency
- **Text**: High contrast for accessibility

### Typography
- **Font**: Inter (400, 500, 600, 700, 800 weights)
- **Scale**: Responsive with adjustable base size (14-24px)
- **Line Height**: 1.6 for comfortable reading

### Spacing
- **Base Unit**: 0.25rem (4px)
- **Common**: 0.5rem, 1rem, 2rem, 3rem, 4rem
- **Container**: max-width 1280px (7xl)

### Animations
- **Transitions**: 200ms ease-out (default)
- **Hover Effects**: Scale, color, shadow, underline animations
- **Skeleton**: Shimmer effect while loading
- **Progress**: Reading progress bar animates smoothly

## Responsive Breakpoints

```
Mobile:     320px, 375px, 425px
Tablet:     768px, 1024px
Desktop:    1280px, 1440px, 1600px+
```

All components are mobile-first with progressive enhancement.

## Performance Optimizations

- **Code Splitting**: Lazy-loaded page routes
- **Image Optimization**: Responsive images with proper sizing
- **Skeleton Loaders**: Perceived performance improvement
- **React Query**: Automatic caching and request deduplication
- **CSS-in-JS**: TailwindCSS for minimal bundle size

## Accessibility Features

- ✅ WCAG AA color contrast compliance
- ✅ Keyboard navigation support
- ✅ Semantic HTML structure
- ✅ ARIA labels and roles
- ✅ Focus indicators
- ✅ Screen reader friendly
- ✅ Reading progress tracking
- ✅ Font size adjustment

## Future Enhancements

Placeholder pages ready for implementation:
- **Search Page**: Full-text search with advanced filters
- **Bookmarks Page**: Client-side saved articles with sync endpoint
- **Topic Landing Pages**: Immersive topic-specific feeds
- **Author Pages**: Author profiles with their article collections

Additional features to implement:
- Live updating headlines with WebSocket
- Read-aloud functionality with Web Speech API
- Offline caching with Service Workers
- Comments system with mock backend
- A/B testing layout variations

## Technology Stack

- **React**: UI framework
- **TypeScript**: Type safety
- **Vite**: Build tool with hot reload
- **TailwindCSS**: Utility-first CSS
- **React Router**: Client-side routing
- **React Query**: Data fetching and caching
- **Express**: Backend server
- **Radix UI**: Accessible component primitives
- **Lucide React**: Icons

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android

## License

MIT - Feel free to use this project as a starter template.

## Notes

The application is fully functional with a mock API providing realistic article data. All core features (theme switching, font size adjustment, reading progress, responsive design) are implemented and ready for production use.

To view the live application, use `pnpm run dev` and navigate to http://localhost:8080.
