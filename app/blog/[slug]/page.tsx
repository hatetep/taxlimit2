import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/lib/blog-data";
import CtaSection from "@/components/CtaSection";

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | Blog TaxLimit`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://taxlimit.pl/blog/${post.slug}`,
      images: [{ url: post.image, width: 800, height: 450 }],
      type: "article",
    },
    alternates: { canonical: `https://taxlimit.pl/blog/${post.slug}` },
  };
}

function renderContent(content: string): string {
  const lines = content.split("\n");
  let html = "";
  let inList = false;
  let inTable = false;
  let tableRows: string[] = [];

  const flushTable = () => {
    if (tableRows.length === 0) return;
    let tableHtml = '<div class="overflow-x-auto my-6"><table class="w-full text-sm border-collapse">';
    tableRows.forEach((row, idx) => {
      const cells = row.split("|").filter((c) => c.trim() !== "");
      if (cells.every((c) => c.trim().replace(/-/g, "").trim() === "")) return;
      const tag = idx === 0 ? "th" : "td";
      const rowClass = idx === 0
        ? 'class="bg-light-bg text-dark font-semibold"'
        : idx % 2 === 0
        ? 'class="bg-white"'
        : 'class="bg-light-bg/50"';
      tableHtml += `<tr ${rowClass}>`;
      cells.forEach((cell) => {
        tableHtml += `<${tag} class="px-4 py-2.5 border border-border text-left">${cell.trim()}</${tag}>`;
      });
      tableHtml += "</tr>";
    });
    tableHtml += "</table></div>";
    html += tableHtml;
    tableRows = [];
    inTable = false;
  };

  const flushList = () => {
    if (inList) {
      html += "</ul>";
      inList = false;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("|")) {
      flushList();
      inTable = true;
      tableRows.push(line);
      continue;
    }

    if (inTable) {
      flushTable();
    }

    if (line.startsWith("### ")) {
      flushList();
      html += `<h3 class="text-xl font-bold text-dark mt-8 mb-3">${processInline(line.slice(4))}</h3>`;
    } else if (line.startsWith("## ")) {
      flushList();
      html += `<h2 class="text-2xl font-bold text-dark mt-10 mb-4">${processInline(line.slice(3))}</h2>`;
    } else if (line.startsWith("- ")) {
      if (!inList) {
        html += '<ul class="my-4 space-y-2 list-none">';
        inList = true;
      }
      html += `<li class="flex items-start gap-2.5 text-body"><span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></span><span>${processInline(line.slice(2))}</span></li>`;
    } else if (line.match(/^\d+\. /)) {
      flushList();
      const match = line.match(/^(\d+)\. (.+)$/);
      if (match) {
        html += `<p class="my-2 text-body"><strong class="text-dark">${match[1]}.</strong> ${processInline(match[2])}</p>`;
      }
    } else if (line.trim() === "") {
      flushList();
      html += "";
    } else if (line.startsWith("**")) {
      flushList();
      html += `<p class="my-4 text-body leading-relaxed">${processInline(line)}</p>`;
    } else if (line.trim() !== "") {
      flushList();
      html += `<p class="my-4 text-body leading-relaxed">${processInline(line)}</p>`;
    }
  }

  flushList();
  if (inTable) flushTable();

  return html;
}

function processInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-dark">$1</strong>')
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const relatedPosts = posts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  const fallbackRelated = posts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2 - relatedPosts.length);

  const related = [...relatedPosts, ...fallbackRelated].slice(0, 2);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: { "@type": "Organization", name: "TaxLimit", url: "https://taxlimit.pl" },
    publisher: { "@type": "Organization", name: "TaxLimit", url: "https://taxlimit.pl" },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://taxlimit.pl" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://taxlimit.pl/blog" },
      { "@type": "ListItem", position: 3, name: post.category, item: `https://taxlimit.pl/blog` },
      { "@type": "ListItem", position: 4, name: post.title, item: `https://taxlimit.pl/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Header */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-white to-light-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-body mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Strona główna</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-dark font-medium">{post.category}</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold text-primary bg-primary-light px-3 py-1.5 rounded-full">
              {post.category}
            </span>
            <time className="text-xs text-body">{post.date}</time>
            <span className="text-xs text-body">{post.readTime} czytania</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-dark mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-lg text-body leading-relaxed">{post.excerpt}</p>
        </div>
      </section>

      {/* Hero image */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="rounded-2xl overflow-hidden aspect-video">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Article body */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div
          className="prose-custom"
          dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
        />
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-light-bg">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-dark mb-8">Przeczytaj również</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {related.map((rel) => (
                <article key={rel.slug} className="bg-white rounded-2xl border border-border p-5 hover:shadow-sm transition-shadow">
                  <span className="text-xs font-semibold text-primary bg-primary-light px-2.5 py-1 rounded-full mb-3 inline-block">
                    {rel.category}
                  </span>
                  <h3 className="font-bold text-dark mb-2 text-sm leading-snug">
                    <Link href={`/blog/${rel.slug}`} className="hover:text-primary transition-colors">
                      {rel.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-body">{rel.date} · {rel.readTime}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-primary-light">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-dark mb-3">
            Masz pytania? Umów bezpłatną konsultację
          </h2>
          <p className="text-body mb-6">
            Nasi specjaliści odpowiedzą na Twoje pytania podatkowe — tego samego dnia roboczego.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-full transition-colors"
          >
            Skontaktuj się z nami
          </Link>
        </div>
      </section>
    </>
  );
}
