import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";
import { isLocale, q, t, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: t[locale].seoBlogTitle,
    description: t[locale].seoBlogDescription,
    alternates: { canonical: `/${locale}/blog` },
  };
}

export default async function LocalizedBlogPage({ params }: PageProps) {
  const { locale: value } = await params;
  const locale = value as Locale;
  const copy = t[locale];
  const localizedPosts = blogPosts.filter((post) => post.lang === locale);
  const posts = localizedPosts.length ? localizedPosts : blogPosts.filter((post) => post.intentGroup === "procurement").slice(0, 8);
  const lead = posts[0];

  return (
    <>
      <section className="blog-head">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href={`/${locale}`}>{copy.home}</Link><span>/</span><span>{copy.blog}</span></nav>
          <h1>{copy.seoBlogTitle}</h1>
          <p className="blog-lede">{copy.blogIntro}</p>
          <div className="blog-head-actions"><Link className="button button-primary" href="/contact?intent=sample">{copy.requestSample}</Link><Link className="button button-secondary" href={`/${locale}/products`}>{copy.compareProducts}</Link></div>
        </div>
      </section>
      {lead ? (
        <section className="shell blog-lead-wrap"><Link className="blog-lead" href={`/${locale}/blog/${lead.slug}`}><div className="blog-lead-media"><Image src={lead.cover} alt={lead.coverAlt} width={900} height={900} sizes="(max-width: 980px) 100vw, 50vw" priority /></div><div className="blog-lead-body"><span className="blog-flag">{lead.market} · {lead.readingMinutes} min</span><h2>{lead.title}</h2><p>{lead.excerpt}</p><span className="blog-more">{copy.readGuide} →</span></div></Link></section>
      ) : null}
      <section className="shell blog-grid-wrap">
        <h2 className="blog-section-title">{copy.blogDetailTitle}</h2>
        <div className="blog-grid">
          {posts.slice(1).map((post) => <Link className="blog-card" key={post.slug} href={`/${locale}/blog/${post.slug}`}><div className="blog-card-media"><Image src={post.cover} alt={post.coverAlt} width={600} height={600} sizes="(max-width: 700px) 100vw, 33vw" /></div><div className="blog-card-body"><span className="blog-flag">{post.market} · {post.readingMinutes} min</span><h3>{post.title}</h3><p>{post.excerpt}</p></div></Link>)}
        </div>
      </section>
      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">{copy.stockRoute}</p><h2>{copy.fiveTitle}</h2></div><p>{copy.fiveIntro}</p></div><div className="buyer-question-grid">{q(locale).map((item) => <article key={item.title}><strong>{item.title}</strong><p>{item.body}</p></article>)}</div></div></section>
    </>
  );
}
