# MyGeekyList MCP Server – UI/UX Context

## Sitemap & Page Structure

```
/Home  
 ├─ explore
 ├─ search
 ├─ about
 ├─ contact
 ├─ blog
 ├─ legal
 │   ├─ terms
 │   └─ privacy
 ├─ login
 ├─ register
 ├─ profile/:username
 │   ├─ lists
 │   ├─ reviews
 │   └─ achievements
 ├─ settings
 ├─ lists
 │   ├─ movies
 │   ├─ tv
 │   ├─ games
 │   ├─ anime
 │   └─ books
 ├─ status-feed
 ├─ leaderboard
 ├─ movie/:id
 ├─ tv/:id
 ├─ game/:id
 ├─ anime/:id
 ├─ manga/:id
 ├─ book/:id
```

### Page UI Structure

#### Home

* Hero section (intro, call to action)
* Explore carousel (cards: movies, tv, games, anime, books)
* Trending / Popular feed

#### Explore

* Tabs for each category (movies, tv, games, anime, books)
* Grid layout of cards

#### Search

* Search input with suggestions dropdown
* Tabs for result filtering
* Grid / list of media cards

#### About & Contact

* Static pages with typography
* Contact form (shadcn form components)

#### Blog

* Post list (Card with title, description, date)
* Post detail (MDX → styled typography)

#### Legal

* Terms & Privacy: styled typography pages

#### Login / Register

* Authentication forms (shadcn input, password, button)
* Tabs or toggle between login/register

#### Profile/\:username

* User header (avatar, bio, stats)
* Tabs: Lists | Reviews | Achievements
* Lists: Media card grids
* Reviews: Card list with rating + comment
* Achievements: Badges grid

#### Settings

* Sidebar navigation (Account, Preferences)
* Forms with inputs, switches, dropdowns

#### Lists

* Subtabs: Movies | TV | Games | Anime | Books
* Grid of cards with status badges (watching, completed, dropped)

#### Status Feed

* Vertical feed of user status updates
* Cards: user avatar, media card snippet, status text

#### Leaderboard

* Table of users ranked by activity / points
* Avatar, username, stats

#### Media Detail Pages (movie/\:id, tv/\:id, game/\:id, anime/\:id, manga/\:id, book/\:id)

* Poster + backdrop banner
* Title, genres, rating, actions (Add Status, Mark status)
* Tabs: Overview | Images | Recommendations | Reviews
* Carousel for screenshots/backdrops

---

## Normalized Data Shape for UI

The MCP server outputs **normalized JSON** for all media. UI can safely assume this structure.

```ts
interface MediaItem {
  id: string;             // unified id (vendor:id)
  vendor: string;         // tmdb | rawg | anilist | gbooks | openlib
  type: string;           // movie | tv | game | anime | manga | book
  title: string;
  description?: string;
  releaseDate?: string;
  genres?: string[];
  rating?: number;        // 0–10 or % normalized
  poster?: string;        // primary image
  backdrop?: string;      // background image
  link?: string;          // canonical external link
}
```

---

## UI Integration Flow

1. **Search Page**

   * Input field → `search_media` → Render grid of `Card`s.
   * Tabs: All | Movies | TV | Games | Anime | Manga | Books.

2. **Detail View**

   * Click `Card` → open `Drawer` or navigate to detail page.
   * Show poster, title, rating, description, genres.
   * Buttons: *Add Status*, *Mark Watching/Played/Reading*.

3. **Recommendations**

   * Below detail view, call `get_recommendations`.
   * Render horizontally scrollable `Card` list.

4. **Images**

   * `get_images` → Fill `Carousel` component for backdrops/screenshots.

---

## Example UI Components

### Card

```tsx
<Card>
  <CardContent>
    <img src={item.poster} className="rounded-md" />
    <h3 className="text-lg font-semibold mt-2">{item.title}</h3>
    <p className="text-sm text-muted-foreground">{item.type}</p>
  </CardContent>
</Card>
```

### Detail Page Header

```tsx
<div className="relative w-full h-64">
  <img src={item.backdrop} className="w-full h-full object-cover rounded-b-md" />
  <div className="absolute bottom-4 left-4 text-white">
    <h1 className="text-3xl font-bold">{item.title}</h1>
    <p className="text-sm">{item.genres?.join(", ")}</p>
  </div>
</div>
```

---

## Summary

* Sitemap expanded into **UI page structure**.
* Each page uses shadcn/ui primitives (Card, Drawer, Tabs, Carousel, Table, Forms).
* MCP server ensures normalized data → UI consumes cleanly.



usage rules:

1. When ask for shdcn/ui components use mcp server.
2. use mcp server for planning and design.



planning rules: when ask  to plan anithing using anything related to shadcn

1. first call mcp server to plan the page.
2. then implement it in the code so that is implemented correctly.
3. apply components  whenever components are appicable
4. apply tailwindcss whenever tailwindcss is appicable
5. use whole blog if possible.(eg login page, register page, profile page, etc.)


implementation rules:

1.first call demo tool to see how it used
then implement it in the code so that is implemented correctly.
