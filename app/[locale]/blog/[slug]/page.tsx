import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPost } from "@/lib/blog";
import { isLocale, q, t, type Locale } from "@/lib/i18n";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return ["de", "fr", "es"].flatMap((locale) => blogPosts.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!isLocale(locale) || !post) return {};
  const copy = t[locale];
  const ownLanguage = post.lang === locale;
  return {
    title: ownLanguage ? post.metaTitle : copy.seoBlogTitle,
    description: ownLanguage ? post.metaDescription : copy.seoBlogDescription,
    alternates: { canonical: `/${locale}/blog/${post.slug}` },
  };
}

export default async function LocalizedBlogPostPage({ params }: PageProps) {
  const { locale: value, slug } = await params;
  if (!isLocale(value)) notFound();
  const locale = value as Locale;
  const post = getPost(slug);
  if (!post) notFound();
  const copy = t[locale];
  const ownLanguage = post.lang === locale;

  return (
    <>
      <article className="post-article">
        <header className="post-hero">
          <div className="shell post-hero-grid">
            <div>
              <nav className="crumbs" aria-label="Breadcrumb"><Link href={`/${locale}`}>{copy.home}</Link><span>/</span><Link href={`/${locale}/blog`}>{copy.blog}</Link><span>/</span><b>{post.title}</b></nav>
              <p className="eyebrow">{ownLanguage ? post.market : copy.blogDetailTitle}</p>
              <h1>{ownLanguage ? post.title : copy.blogDetailTitle}</h1>
              <p>{ownLanguage ? post.excerpt : copy.blogIntro}</p>
              <div className="blog-head-actions"><Link className="button button-primary" href="/contact?intent=sample">{copy.requestSample}</Link><Link className="button button-secondary" href={`/${locale}/products`}>{copy.compareProducts}</Link></div>
            </div>
            <div className="post-hero-media"><Image src={post.cover} alt={post.coverAlt} fill sizes="(max-width: 960px) 100vw, 45vw" priority /></div>
          </div>
        </header>

        <section className="shell post-body localized-post-body">
          {ownLanguage ? post.sections.slice(0, 5).map((section) => <section className="post-section" key={section.heading}><h2>{section.heading}</h2>{section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}</section>) : <section className="post-section"><h2>{copy.blogDetailTitle}</h2><p>{copy.blogIntro}</p><p>{copy.stockCopy}</p></section>}
        </section>
      </article>
      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">{copy.stockRoute}</p><h2>{copy.fiveTitle}</h2></div><p>{copy.fiveIntro}</p></div><div className="buyer-question-grid">{q(locale).map((item) => <article key={item.title}><strong>{item.title}</strong><p>{item.body}</p></article>)}</div></div></section>
    </>
  );
}
