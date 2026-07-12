import Image from "next/image";
import Link from "next/link";

export interface BlogPost {
  id: string;
  imageSrc: string;
  category: string;
  date: string;
  title: string;
  slug: string;
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-5">
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10">
        <Image
          src={post.imageSrc}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
          <span className="text-white">{post.category}</span>
          <span>•</span>
          <span>{post.date}</span>
        </div>
        <h3 className="text-2xl font-serif font-medium text-white leading-tight group-hover:text-white/80 transition-colors">
          {post.title}
        </h3>
      </div>
    </Link>
  );
}
