# Design Guidelines: Instagram Lead Analyzer

## Design Approach

**Selected Approach:** Modern SaaS Design System
**Justification:** This is a B2B productivity tool focused on data analysis and lead qualification. Drawing inspiration from Linear, Vercel Dashboard, and Stripe's design language to create a professional, data-focused interface that prioritizes clarity and efficiency.

**Core Principles:**
- Information clarity over visual flourish
- Purposeful use of color for status and hierarchy
- Efficient data presentation with scannable layouts
- Professional polish suitable for business users

---

## Color Palette

### Dark Mode (Primary)
- **Background Layers:** 
  - Base: 240 10% 3.9% (deep charcoal)
  - Card/Surface: 240 10% 8% (elevated surfaces)
  - Elevated: 240 5% 12% (modals, popovers)

- **Brand/Primary:** 271 81% 56% (Instagram purple #8B5CF6)
  - Use for CTAs, active states, brand moments
  - Hover: 271 81% 50%

- **Accent/Success:** 142 76% 36% (emerald green)
  - Use for positive scores, success states, completed analyses
  
- **Warning/Attention:** 38 92% 50% (amber)
  - Use for medium scores, pending states, rate limits

- **Destructive/Error:** 0 84% 60% (red)
  - Use for low scores, failed analyses, errors

- **Text Hierarchy:**
  - Primary: 0 0% 98%
  - Secondary: 240 5% 64.9%
  - Muted: 240 3.8% 46.1%

### Light Mode (Secondary)
- **Background Layers:**
  - Base: 0 0% 100%
  - Card/Surface: 0 0% 98%
  - Elevated: 240 4.8% 95.9%

- Maintain same hue for primary/accent colors with adjusted lightness for contrast

---

## Typography

**Font Families:**
- **UI/Body:** Inter (Google Fonts) - Clean, professional, excellent readability
- **Monospace/Data:** JetBrains Mono - For usernames, scores, technical data

**Scale:**
- **Display (Reports):** text-4xl font-bold (36px)
- **H1 (Page Titles):** text-3xl font-bold (30px)
- **H2 (Sections):** text-2xl font-semibold (24px)
- **H3 (Subsections):** text-xl font-semibold (20px)
- **Body:** text-base (16px)
- **Small/Meta:** text-sm (14px)
- **Micro/Labels:** text-xs (12px)

---

## Layout System

**Spacing Primitives:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6, p-8
- Section gaps: gap-6, gap-8
- Card spacing: space-y-4
- Button padding: px-6 py-3

**Grid Structure:**
- Max container width: max-w-7xl mx-auto
- Dashboard columns: grid grid-cols-12 gap-6
- Responsive breakpoints: md: (768px), lg: (1024px), xl: (1280px)

---

## Component Library

### Core Navigation
- **Top Navigation Bar:**
  - Fixed header with backdrop blur (backdrop-blur-sm bg-background/80)
  - Logo/Brand left, primary nav center, user menu right
  - Height: h-16
  - Border bottom: border-b

### Data Display Components
- **Stat Cards:**
  - Grid layout for metrics (Total Analyzed, Success Rate, Avg Score)
  - Large number display with label
  - Subtle background with border: bg-card border rounded-lg p-6
  - Icon indicator for each metric

- **Report Sections:**
  - Collapsible accordion for 8 analysis sections
  - Each section: bg-card border rounded-lg
  - Section headers with icons
  - Colored score badges (pill style)

- **Analysis Results Table:**
  - Striped rows for readability
  - Username in monospace font
  - Score with color-coded background
  - Action buttons (View Report, Export) right-aligned

### Form Elements
- **Input Fields:**
  - Username input with @ prefix indicator
  - Briefing textarea with character counter (min 10 chars)
  - Clear focus states: ring-2 ring-primary
  - Helper text below fields

- **File Upload:**
  - Drag-and-drop zone with dashed border
  - File type indicators (.txt, .csv)
  - Preview of uploaded usernames

- **Buttons:**
  - Primary: bg-primary hover:bg-primary/90
  - Secondary: variant="outline"
  - Icon buttons for actions: size="icon"
  - Loading states with spinner

### Progress & Feedback
- **Batch Progress Indicator:**
  - Linear progress bar with percentage
  - Real-time counters: "Processing 5 of 20"
  - Live update of success/failure counts
  - Color transitions as progress advances

- **Toast Notifications:**
  - Bottom-right positioning
  - Auto-dismiss after 5s
  - Success/Error variants with icons

### Data Visualization
- **Score Displays:**
  - Large circular or linear gauges for LQS
  - Color-coded zones (0-40 red, 41-70 amber, 71-100 green)
  - Percentage or 0-100 scale

- **Export Options:**
  - Dropdown menu with CSV and JSON options
  - Icons for each format
  - Download confirmation feedback

---

## Page-Specific Layouts

### Home/Analysis Page
- Hero-style input section at top (not full viewport)
- Centered form: max-w-2xl
- Recent analyses grid below: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### Batch Analysis Page
- Split layout: Upload/Input left, Preview/Stats right
- Sticky stats panel during processing
- Results in scrollable table below

### Report Detail Page
- Full-width header with profile summary
- Two-column layout: Scores left (sticky), Sections right (scrollable)
- Export button in fixed bottom bar

### History Page
- Filter bar at top (date range, score range, search)
- Sortable table with pagination
- Bulk action toolbar

---

## Animations

**Minimal, Purposeful Motion:**
- Page transitions: fade-in 200ms
- Card hovers: subtle lift (transform scale-[1.02])
- Loading spinners: rotate animation
- Progress bars: smooth width transitions
- No parallax, no heavy scroll animations

---

## Accessibility

- Maintain WCAG AA contrast ratios in both modes
- Focus indicators on all interactive elements
- Semantic HTML structure
- ARIA labels for icon-only buttons
- Keyboard navigation support for all workflows

---

## Images

**No hero images required.** This is a data-focused tool where the interface itself is the product. Focus on clean UI, clear data presentation, and functional excellence.