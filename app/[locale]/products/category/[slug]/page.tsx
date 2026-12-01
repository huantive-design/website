import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, q, t, type Locale } from "@/lib/i18n";
import { categories, getCategory, productsByCategory } from "@/lib/products";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return ["de", "fr", "es"].flatMap((locale) => categories.map((category) => ({ locale, slug: category.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const category = getCategory(slug);
  if (!isLocale(locale) || !category) return {};
  return {
    title: `${category.name} | ${t[locale].seoHomeTitle}`,
    description: t[locale].seoHomeDescription,
    alternates: { canonical: `/${locale}/products/category/${category.slug}` },
  };
}

export default async function LocalizedCategoryPage({ params }: PageProps) {
  const { locale: value, slug } = await params;
  if (!isLocale(value)) notFound();
  const locale = value as Locale;
  const category = getCategory(slug);
  if (!category) notFound();
  const copy = t[locale];
  const items = productsByCategory(category.slug);

  return (
    <>
      <section className="category-hero">
        <div className="category-hero-copy shell">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href={`/${locale}`}>{copy.home}</Link><span>/</span><Link href={`/${locale}/products`}>{copy.products}</Link><span>/</span><b>{category.name}</b></nav>
          <p className="eyebrow">{copy.category}</p>
          <h1>{category.heading}</h1>
          <p>{category.intro}</p>
          <div className="button-row"><Link className="button button-primary" href="/contact?intent=sample">{copy.requestSample}</Link><Link className="button button-secondary" href={`/${locale}/products`}>{copy.compareProducts}</Link></div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">{items.length} product platforms</p><h2>{copy.channelFit}</h2></div><p>{copy.stockCopy}</p></div>
        <div className="localized-product-list">
          {items.map((product) => <article className="localized-product-row" key={product.slug}><div><strong>{product.name}</strong><p>{product.summary}</p></div><Link href={`/${locale}/products/${product.slug}`}>{copy.viewDetails} →</Link></article>)}
        </div>
      </section>
      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">{copy.stockRoute}</p><h2>{copy.fiveTitle}</h2></div><p>{copy.fiveIntro}</p></div><div className="buyer-question-grid category-buyer-question-grid">{q(locale).map((item) => <article key={item.title}><strong>{item.title}</strong><p>{item.body}</p></article>)}</div></div></section>
    </>
  );
}
