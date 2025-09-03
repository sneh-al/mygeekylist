# UI/UX Specification

## Design System
- **Component Library:** [shadcn/ui](https://ui.shadcn.com)
- **Styling:** TailwindCSS with light/dark themes.
- **Typography:** Modern, clean sans-serif.

## Core Components
- Navigation bar with search.
- Content cards for media items.
- Tabs for profile sections (lists, reviews, achievements).
- Modal dialogs for login/register.
- Feed with posts & reactions.

## Layout Principles
- Grid-based responsive layout.
- Consistent spacing & padding.
- Accessible color contrast and keyboard navigation.


**Components Inventory**
- Navigation: `NavigationMenu`, `Tabs`, `Breadcrumb`
- Content: `Card`, `Badge`, `Table`, `Accordion`
- Overlays: `Dialog`, `Drawer`, `Popover`, `Tooltip`
- Forms: `Form`, `Input`, `Textarea`, `Select`, `Switch`
- Feedback: `Toast`, `Alert`, `Progress`, `Skeleton`
- Media: `AspectRatio`, `Carousel` (community), `Avatar`

**Page Skeletons**
- **Home**: Hero → Explore Carousels → Trending Grid
- **Explore/Search**: Search bar + Filter `DropdownMenu` → Tabs → Card Grid
- **Detail**: Backdrop header → metadata → `Tabs` (Overview, Images, Recommendations, Reviews)
- **Lists**: Tabs per type → Card grid with status `Badge` + inline `Popover` to update
- **Profile**: Header (avatar/stats) → Tabs (Lists/Reviews/Achievements)
- **Feed**: Vertical cards with actions (like/comment)
- **Leaderboard**: `Table` with rank, user, metrics
