import { Search } from "lucide-react";
import { MediaCard } from "@/components/media-card";
import { Input } from "@/components/ui/input";


const trendingData = [
  { title: "The Last Frontier", href: "/movie/1", imageUrl: "https://picsum.photos/200/300" },
  { title: "Echoes of Tomorrow", href: "/movie/2", imageUrl: "https://picsum.photos/200" },
  { title: "Crimson Horizon", href: "/movie/3", imageUrl: "https://picsum.photos/200" },
  { title: "Silent Echoes", href: "/movie/4", imageUrl: "https://picsum.photos/200/300" },
  { title: "The Forgotten City", href: "/movie/5", imageUrl: "https://picsum.photos/200/300" },
];

const gamesData = [
  { title: "Galactic Conquest", href: "/game/1", imageUrl: "https://picsum.photos/200/300" },
  { title: "Mystic Realms", href: "/game/2", imageUrl: "https://picsum.photos/200/300" },
  { title: "Urban Legends", href: "/game/3", imageUrl: "https://picsum.photos/200/300" },
  { title: "Cyberpunk City", href: "/game/4", imageUrl: "https://picsum.photos/200/300" },
  { title: "Ancient Empires", href: "/game/5", imageUrl: "https://picsum.photos/200/300" },
];

const moviesData = [
  { title: "The Silent Witness", href: "/movie/6", imageUrl: "https://picsum.photos/200/300" },
  { title: "Eternal Echoes", href: "/movie/7", imageUrl: "https://picsum.photos/200/300" },
  { title: "Crimson Tide", href: "/movie/8", imageUrl: "https://picsum.photos/200/300" },
  { title: "Whispers of the Past", href: "/movie/9", imageUrl: "https://picsum.photos/200/300" },
  { title: "The Lost Horizon", href: "/movie/10", imageUrl: "https://picsum.photos/200/300" },
];

const tvData = [
  { title: "The Last Frontier", href: "/tv/1", imageUrl: "https://picsum.photos/200/300" },
  { title: "Echoes of Tomorrow", href: "/tv/2", imageUrl: "https://picsum.photos/200/300" },
  { title: "Crimson Horizon", href: "/tv/3", imageUrl: "https://picsum.photos/200/300" },
  { title: "Silent Echoes", href: "/tv/4", imageUrl: "https://picsum.photos/200/300" },
  { title: "The Forgotten City", href: "/tv/5", imageUrl: "https://picsum.photos/200/300" },
];

const animeData = [
  { title: "Celestial Guardians", href: "/anime/1", imageUrl: "https://picsum.photos/200/300" },
  { title: "Mystic Echoes", href: "/anime/2", imageUrl: "https://picsum.photos/200/300" },
  { title: "Crimson Skies", href: "/anime/3", imageUrl: "https://picsum.photos/200/300" },
  { title: "Silent Whispers", href: "/anime/4", imageUrl: "https://picsum.photos/200/300" },
  { title: "The Lost City", href: "/anime/5", imageUrl: "https://picsum.photos/200/300" },
];

function MediaSection({ title, items }: { title: string; items: typeof trendingData }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((item) => (
          <MediaCard key={item.href} {...item} />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="container py-6">
      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search for games, movies, TV shows, anime..."
          className="h-12 rounded-lg pl-10 text-base"
        />
      </div>
     

      <div className="space-y-10">
        <MediaSection title="Trending Now" items={trendingData} />
        <MediaSection title="Popular Games" items={gamesData} />
        <MediaSection title="Top Movies" items={moviesData} />
        <MediaSection title="Best TV Shows" items={tvData} />
        <MediaSection title="Featured Anime" items={animeData} />
      </div>
    </main>
  );
}
