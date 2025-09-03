import Image from "next/image";
import Link from "next/link";

interface MediaCardProps {
  title: string;
  href: string;
  imageUrl: string;
}

export function MediaCard({ title, href, imageUrl }: MediaCardProps) {
  return (
    <Link href={href} className="block group">
      <div className="overflow-hidden rounded-lg">
        <Image
          src={imageUrl }
          alt={title}
          width={500}
          height={750}
          className="aspect-[2/3] object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="mt-2">
        <h3 className="text-sm font-medium truncate group-hover:text-primary">{title}</h3>
      </div>
    </Link>
  );
}
