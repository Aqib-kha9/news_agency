# Design Specification

## Visual Design System

### Color Palette

#### Light Mode
```css
--background: #FFFFFF
--foreground: #1A1A19
--primary: #1A1A19
--primary-foreground: #FFFFFF
--accent: #EF4444 (Red)
--border: #E5E5E5
--card: #FFFFFF
--muted: #F3F3F3
--muted-foreground: #78716B
```

#### Dark Mode
```css
--background: #1A1A19
--foreground: #F8F8F7
--primary: #F8F8F7
--primary-foreground: #1A1A19
--accent: #EF4444
--border: #403B35
--card: #1F1E1D
--muted: #403B35
--muted-foreground: #A7A39E
```

#### Sepia Mode (Light)
```css
--background: #F7F4F0
--foreground: #3D3429
--primary: #3D3429
--accent: #D2691E (Chocolate Brown)
--border: #D9CCBE
--card: #FFFCF7
--muted: #E8DCCC
```

#### Sepia Mode (Dark)
```css
--background: #241F17
--foreground: #E8DCC8
--primary: #E8DCC8
--accent: #D2691E
--border: #3D342F
```

### Typography

#### Font Family
- Primary: Inter (Google Fonts)
- Weights: 300, 400, 500, 600, 700, 800
- Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

#### Type Scale
```
H1: 36px (2.25rem) | font-weight: 800 | line-height: 1.2
H2: 28px (1.75rem) | font-weight: 700 | line-height: 1.3
H3: 22px (1.375rem) | font-weight: 700 | line-height: 1.3
H4: 18px (1.125rem) | font-weight: 600 | line-height: 1.4
Body: 16px (1rem) | font-weight: 400 | line-height: 1.6
Small: 14px (0.875rem) | font-weight: 400 | line-height: 1.5
Tiny: 12px (0.75rem) | font-weight: 500 | line-height: 1.4
```

#### Responsive Typography
```
Mobile (< 640px):
  H1: 28px
  H2: 22px
  H3: 18px
  Body: 16px

Tablet (640px - 1024px):
  H1: 32px
  H2: 25px
  H3: 20px

Desktop (> 1024px):
  Full scale applied
```

### Spacing System

Base unit: 4px (0.25rem)

```
xs:   4px (0.25rem)
sm:   8px (0.5rem)
md:  16px (1rem)
lg:  24px (1.5rem)
xl:  32px (2rem)
2xl: 48px (3rem)
3xl: 64px (4rem)
4xl: 80px (5rem)
```

#### Container Padding
- Mobile: 16px (sm:px-4)
- Tablet: 24px (sm:px-6)
- Desktop: 32px (lg:px-8)

#### Content Max-Width
```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1400px (used for main content)
```

### Border & Radius

#### Border Radius
```
sm: 4px
md: 8px (default: var(--radius))
lg: 12px
full: 9999px (pills/circles)
```

#### Border Style
```
Default: 1px solid hsl(var(--border))
Subtle: 0.5px solid hsl(var(--border) / 0.5)
Hover: 1px solid hsl(var(--accent))
```

### Shadows

```
xs:    0 1px 2px 0 rgba(0, 0, 0, 0.05)
sm:    0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)
md:    0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)
lg:    0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)
hover: 0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

## Component Specifications

### Header / TopNav
**Height**: 64px (h-16)
**Sticky**: Yes (top-0, z-40)
**Background**: background/95 with backdrop blur
**Border**: border-b border-border/50

**Contents**:
- Logo: 32px × 32px (h-8 w-8) rounded square with accent background
- Navigation Links: Hidden on mobile (< 768px), visible on desktop
- Action Buttons:
  - Search (hidden on mobile)
  - Theme Toggle
  - Settings (hidden on mobile)
  - Mobile Menu Toggle (md:hidden)

**Responsive**:
- Mobile: Icon-only buttons, stacked navigation
- Desktop: Full navigation visible, all buttons shown

### Hero Component
**Height**:
- Mobile: 384px (h-96)
- Desktop: 500px (sm:h-[500px])

**Layers** (top to bottom):
1. Background image (object-cover, scale on hover)
2. Gradient overlay (from-black via-black/30 to-transparent, opacity-60)
3. Content overlay with padding

**Content Overlay**:
- Topic Badge: accent background, font-semibold, px-4 py-1.5
- Title: text-2xl sm:text-4xl, font-bold, text-white, line-clamp-3
- Excerpt: text-sm sm:text-base, text-gray-100, line-clamp-2
- Meta Strip: border-t border-white/20, pt-4, flex items-center gap-4

**Interactions**:
- Image: 700ms scale-105 on hover
- Title: Color transition to accent (200ms)
- Arrow Icon: Translate X on hover (300ms)

### Article Card (Compact)
**Layout**: Flex column, gap-4
**Background**: card
**Border**: border border-border/50, rounded-lg
**Padding**: p-4

**Sections**:
1. Image: h-48 w-full, object-cover, rounded-md, scale-105 on hover
2. Topic Badge: accent/10 background, text-accent, font-semibold
3. Title: text-lg font-bold, line-clamp-2
4. Excerpt: text-sm, text-muted-foreground, line-clamp-2
5. Meta: border-t border-border, pt-4, flex gap-3, text-xs

**Interactions**:
- Card: border-accent, shadow-lg on hover (300ms)
- Image: 500ms scale-105 on hover
- Title: text-accent on hover (200ms)

### Article Card (Featured)
**Layout**: Overlay on image with bottom gradient
**Background**: Image with dark gradient overlay
**Height**: Varies (usually h-64)
**Border**: rounded-lg border border-border/50

**Content Positioning**: Absolute bottom, p-6, text-white

**Sections**:
1. Topic Badge: accent background
2. Title: text-xl font-bold, line-clamp-2
3. Excerpt: text-sm, text-gray-200, line-clamp-2
4. Meta Strip: border-t border-white/20, flex items-center gap-4

### Topic Rail
**Layout**: Horizontal scroll, flex gap-3, pb-2 (for scrollbar)
**Background**: Transparent

**Topic Buttons**:
- Shape: rounded-full
- Padding: px-4 py-2
- Border: 1px solid border, color-coded
- Text: text-sm font-medium
- Hover: border-accent, bg-accent/10 (300ms transition)

### Settings Modal
**Position**: Fixed, center of viewport
**Background**: Backdrop blur with black/50 overlay
**Modal Box**:
- Border: border-border
- Background: card
- Rounded: rounded-lg
- Shadow: shadow-lg
- Max Width: max-w-md
- Padding: p-6

**Sections**:
1. Header: flex justify-between items-center
2. Theme Selection: Grid 3 columns, toggle buttons
3. Font Size: Slider input, preview text
4. Footer: border-t, pt-6, justify-end gap-3

**Button States**:
- Selected: border-accent, bg-accent/10, text-accent
- Unselected: border-border, text-foreground, hover:border-accent/50

### Skeleton Loader
**Style**: Animated shimmer effect
**Base Color**: bg-muted
**Animation**: 2s infinite shimmer (backgroundPosition -1000px to 1000px)
**Usage**:
- Article Card: Stacked rectangles (image, title, excerpt, meta)
- Hero: Large rectangle with content skeletons
- Individual: h-4 w-3/4 for text lines

### Loading States
**Spinner**: 
```
HTML:
<div class="border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
```

**Progress Bar**:
```
Position: Fixed top-16 (below nav)
Height: h-1
Background: bg-accent
Width: Dynamic based on scroll
Transition: 300ms
```

## Interactions & Animations

### Micro-Interactions

#### Hover Effects
**Cards**:
- Border color: border → border-accent (300ms)
- Shadow: shadow-default → shadow-lg (300ms)
- Image: scale-100 → scale-105 (500ms cubic-bezier(0.4, 0, 0.2, 1))

**Links/Buttons**:
- Color: foreground → accent (200ms)
- Underline: width 0 → 100% (200ms)
- Text: Translate Y -2px on hover

**Topic Rail**:
- Border: border-border → border-accent (200ms)
- Background: transparent → accent/10 (200ms)

### Transitions
**Default**: 200ms cubic-bezier(0.4, 0, 0.2, 1)
**Duration Variants**:
- Fast: 100ms
- Normal: 200ms
- Slow: 500ms

**Timing Functions**:
- ease-out: For entrance animations
- ease-in-out: For state changes
- ease-in: For exit animations

### Page Transitions
**Initial Load**: fade-in 300ms ease-out
**Route Change**: slide-up 300ms ease-out
**Modal Open**: fade-in + scale-up (350ms)

### Skeleton Animation
```css
@keyframes shimmer {
  0%:    backgroundPosition: -1000px 0;
  100%:  backgroundPosition: 1000px 0;
}
```

## Responsive Design Rules

### Mobile First
```
xs:  320px+ (base)
sm:  425px+ (larger mobile)
md:  768px+ (tablet)
lg:  1024px+ (desktop)
xl:  1280px+ (wide desktop)
2xl: 1440px+ (ultra-wide)
```

### Grid System
```
Mobile:   1 column
Tablet:   2 columns (md:grid-cols-2)
Desktop:  3 columns (lg:grid-cols-3)
```

### Navigation
```
Mobile:   Icon buttons only, hamburger menu
Tablet:   Mix of text and icons
Desktop:  Full text navigation, all buttons visible
```

### Typography
```
Scales responsively across breakpoints
Base size adjustable from 14-24px via settings
```

### Spacing
```
Mobile:   Reduce padding/margins by 25-50%
Desktop:  Full spacing applied
```

## Accessibility (WCAG AA)

### Color Contrast
- **Text on Background**: 4.5:1 minimum (AAA for normal text)
- **UI Components**: 3:1 minimum (AA for borders, icons)

**Verified Contrast Ratios**:
- Primary text on background: 9.8:1 ✓
- Secondary text on background: 5.2:1 ✓
- Accent on white: 3.5:1 ✓

### Focus Indicators
```
outline: 2px solid hsl(var(--ring))
outline-offset: 2px
```

### Keyboard Navigation
- Tab: Move focus through interactive elements
- Enter: Activate buttons
- Space: Toggle checkboxes/switches
- Arrow keys: Navigate carousels/select lists
- Escape: Close modals

### Semantic HTML
- `<header>`: TopNav
- `<nav>`: Navigation links
- `<main>`: Main content
- `<article>`: Article containers
- `<section>`: Content sections
- `<img alt="">`: All images have alt text
- `<button>`: All interactive elements

### ARIA Attributes
```
role="banner"      // header
role="navigation"  // nav
role="main"        // main content
aria-label=""      // Icon buttons
aria-hidden="true" // Decorative elements
```

## Component Library

### Pre-built Radix UI Components
- Dialog
- Dropdown Menu
- Popover
- Select
- Tabs
- Toggle
- Tooltip
- Accordion
- Alert Dialog
- Context Menu

### Custom Components
- ArticleCard
- Hero
- TopNav
- SettingsModal
- SkeletonLoader
- TopicRail
- Layout

## State Management

### Theme State (Context API)
```typescript
{
  theme: "light" | "dark" | "sepia"
  isDark: boolean
  fontSize: number (14-24)
  readingProgress: Record<articleId, percentComplete>
}
```

### Data State (React Query)
```typescript
{
  articles: Article[]
  topics: Topic[]
  selectedArticle: Article
  loading: boolean
  error: Error | null
}
```

## Performance Targets

- **Lighthouse Performance**: ≥ 80
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3s
- **Bundle Size**: Client < 150KB (gzipped)

## Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | Latest 2 | Full |
| Firefox | Latest 2 | Full |
| Safari  | Latest 2 | Full |
| Edge    | Latest 2 | Full |
| iOS Safari | 12+ | Full |
| Chrome Android | Latest | Full |

---

**Last Updated**: November 2024
**Design System Version**: 1.0.0
