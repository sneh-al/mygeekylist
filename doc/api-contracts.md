# API Contracts

## External APIs
- **Movies & TV:** TMDb API
- **Games:** IGDB or RAWG API
- **Anime/Manga:** AniList API
- **Books:** Open Library API

## Internal Endpoints (Example)
- `POST /auth/register`
- `POST /auth/login`
- `GET /media/:id`
- `POST /list/add`
- `GET /profile/:username`



## MCP Tools (normalized)
```jsonc
// search_media
{ "query": "string", "type": "movie|tv|game|anime|manga|book|any", "page": 1 }

// get_media
{ "vendor": "tmdb|igdb|rawg|anilist|gbooks|openlib", "id": "string" }

// get_recommendations
{ "vendor": "tmdb|igdb|rawg|anilist|gbooks", "id": "string", "limit": 12 }

// get_images
{ "vendor": "tmdb|rawg|igdb|anilist|gbooks|openlib", "id": "string" }
```

**MediaItem (normalized)**  
```ts
type MediaItem = {
  id: string;       // vendor:id
  vendor: string;
  type: "movie"|"tv"|"game"|"anime"|"manga"|"book";
  title: string;
  description?: string;
  releaseDate?: string;
  genres?: string[];
  rating?: number;
  poster?: string;
  backdrop?: string;
  link?: string;
};