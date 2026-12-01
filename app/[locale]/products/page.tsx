import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, q, t, type Locale } from "@/lib/i18n";
import { categories, products } from "@/lib/products";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: `${t[locale].products} | ${t[locale].seoHomeTitle}`,
    description: t[locale].seoHomeDescription,
    alternates: { canonical: `/${locale}/products` },
  };
}

export default async function LocalizedProductsPage({ params }: PageProps) {
  const { locale: value } = await params;
  const locale = value as Locale;
  const copy = t[locale];

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href={`/${locale}`}>{copy.home}</Link><span>/</span><b>{copy.products}</b></nav>
          <p className="eyebrow">{copy.products}</p>
          <h1>{copy.heroTitle}</h1>
          <p>{copy.heroCopy}</p>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">{copy.category}</p><h2>{copy.channelFit}</h2></div><p>{copy.stockCopy}</p></div>
        <div className="category-card-grid">
          {categories.map((category) => (
            <Link className="category-card" href={`/${locale}/products/category/${category.slug}`} key={category.slug}>
              <span className="category-card-body localized-card-body"><small>{category.primaryKeyword}</small><strong>{category.name}</strong><em>{category.buyerNote}</em><b>{copy.viewDetails} →</b></span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow">{copy.productInfo}</p><h2>{copy.relatedProducts}</h2></div><p>{copy.fiveIntro}</p></div>
          <div className="localized-product-list">
            {products.map((product) => (
              <article className="localized-product-row" key={product.slug}>
                <div><strong>{product.name}</strong><p>{product.summary}</p></div>
                <Link href={`/${locale}/products/${product.slug}`}>{copy.viewDetails} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section shell"><div className="buyer-question-grid">{q(locale).map((item) => <article key={item.title}><strong>{item.title}</strong><p>{item.body}</p></article>)}</div></section>
    </>
  );
}
