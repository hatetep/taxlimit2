import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog podatkowy TaxLimit | Aktualności, ulgi, KSeF, ZUS",
  description:
    "Praktyczne artykuły o podatkach, ZUS, KSeF i rachunkowości dla przedsiębiorców. Aktualne informacje i porady od specjalistów TaxLimit.",
  openGraph: {
    title: "Blog TaxLimit — Wiedza, która się opłaca",
    description: "Aktualności podatkowe i praktyczne porady dla przedsiębiorców.",
    url: "https://taxlimit.pl/blog",
  },
  alternates: { canonical: "https://taxlimit.pl/blog" },
};

const categories = ["Wszystkie", ...Array.from(new Set(posts.map((p) => p.category)))];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav className="text-sm text-body mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <span className="mx-2">/</span>
            <span className="text-dark font-medium">Blog</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-dark mb-6">
            Blog — Wiedza, która się opłaca
          </h1>
          <p className="text-xl text-body max-w-xl mx-auto">
            Aktualności podatkowe, porady dla przedsiębiorców i praktyczne analizy
            od specjalistów TaxLimit.
          </p>
        </div>
      </section>

      {/* Category pills */}
      <section className="py-8 border-b border-border bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className={`px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                  cat === "Wszystkie"
                    ? "bg-primary text-white"
                    : "bg-light-bg text-body hover:bg-primary-light hover:text-primary border border-border"
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl border border-border overflow-hidden cursor-pointer block
                           transition-all duration-300 ease-out
                           hover:-translate-y-2 hover:shadow-xl hover:border-primary/40"
              >
                <div className="aspect-video bg-light-bg overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-body">{post.readTime} czytania</span>
                  </div>
                  <h2 className="font-bold text-dark mb-2 leading-snug group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h2>
                  <p className="text-sm text-body leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <time className="text-xs text-body">{post.date}</time>
                    <span className="text-sm font-semibold text-primary group-hover:text-primary-dark transition-colors inline-flex items-center gap-1">
                      Czytaj <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
