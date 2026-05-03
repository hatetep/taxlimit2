import Link from "next/link";
import { posts } from "@/lib/blog-data";

export default function BlogPreview() {
  const latest = posts.slice(0, 3);

  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4">
            Wiedza, która się opłaca
          </h2>
          <p className="text-lg text-body max-w-xl mx-auto">
            Aktualności podatkowe i praktyczne porady dla przedsiębiorców.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {latest.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-video bg-light-bg relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-body">{post.readTime}</span>
                </div>
                <h3 className="font-bold text-dark mb-2 leading-snug line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-body leading-relaxed mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <time className="text-xs text-body">{post.date}</time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors inline-flex items-center gap-1"
                  >
                    Czytaj więcej <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center px-6 py-3 border-2 border-primary text-primary hover:bg-primary-light font-semibold rounded-full transition-colors"
          >
            Wszystkie artykuły
          </Link>
        </div>
      </div>
    </section>
  );
}
