import { PageHero } from "@/components/ui/PageHero";
import { BlogCard, type BlogPost } from "@/components/ui/BlogCard";

const blogPosts: BlogPost[] = Array.from({ length: 10 }).map((_, i) => ({
  id: `post-${i}`,
  imageSrc: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&q=80",
  category: ["Design", "Business", "Framer", "Tutorial"][i % 4],
  date: "Oct 24, 2026",
  title: [
    "How to build a high-converting landing page in Framer",
    "The business case for premium website templates",
    "5 Framer features you aren't using (but should be)",
    "From freelance to product business: My journey",
    "Why speed matters more than ever for your website"
  ][i % 5],
  slug: `post-${i}`
}));

export default function BlogPage() {
  return (
    <div className="pb-20">
      <PageHero
        badge="BLOG"
        title="Where Framer meets business"
        subtitle="Weekly posts by the creator behind 2,000+ template sales."
      />

      {/* Grid of 10 blog posts (2 columns x 5 rows) */}
      <section className="px-5 sm:px-8 max-w-5xl mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
