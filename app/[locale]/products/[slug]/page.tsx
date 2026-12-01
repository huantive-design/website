import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, q, t, type Locale } from "@/lib/i18n";
import { getCategory, getProduct, products } from "@/lib/products";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return ["de", "fr", "es"].flatMap((locale) => products.map((product) => ({ locale, slug: product.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) return {};
  return {
    title: `${product.name} | ${t[locale].seoHomeTitle}`,
    description: t[locale].seoHomeDescription,
    alternates: { canonical: `/${locale}/products/${product.slug}` },
  };
}

export default async function LocalizedProductPage({ params }: PageProps) {
  const { locale: value, slug } = await params;
  if (!isLocale(value)) notFound();
  const locale = value as Locale;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.categorySlug);
  const copy = t[locale];

  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href={`/${locale}`}>{copy.home}</Link><span>/</span><Link href={`/${locale}/products`}>{copy.products}</Link><span>/</span><b>{product.name}</b></nav>
          <p className="eyebrow">{category?.name ?? copy.products}</p>
          <h1>{product.name}</h1>
          <p>{product.summary}</p>
          <div className="button-row"><Link className="button button-primary" href={`/contact?intent=sample&product=${product.slug}`}>{copy.requestSample}</Link><Link className="button button-secondary" href={`/${locale}/products/category/${product.categorySlug}`}>{copy.compareProducts}</Link></div>
        </div>
      </section>
      <section className="section shell localized-product-detail">
        <div className="localized-product-media"><Image src={product.images[0]} alt={product.imageAlts?.[0] ?? product.name} fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
        <div>
          <p className="eyebrow">{copy.productInfo}</p>
          <h2>{copy.specs}</h2>
          {product.specs ? <dl className="spec-table localized-specs"><div><dt>Model</dt><dd>{product.specs.model}</dd></div>{product.specs.battery ? <div><dt>Battery</dt><dd>{product.specs.battery}</dd></div> : null}{product.specs.power ? <div><dt>Power</dt><dd>{product.specs.power}</dd></div> : null}{product.specs.productSize ? <div><dt>Size</dt><dd>{product.specs.productSize}</dd></div> : null}{product.specs.cartonSize ? <div><dt>Carton</dt><dd>{product.specs.cartonSize}</dd></div> : null}</dl> : null}
          <div className="tag-list">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">{copy.productInfo}</p><h2>{product.name}</h2></div><p>{product.buyerSummary ?? product.summary}</p></div>
        <div className="scope-grid">
          {product.features.map((feature) => <article key={feature}><strong>{feature}</strong><p>{copy.stockCopy}</p></article>)}
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow">{copy.channelFit}</p><h2>{copy.relatedProducts}</h2></div><p>{copy.fiveIntro}</p></div>
          <div className="application-grid">{product.applications.map((application) => <article key={application}><strong>{application}</strong><p>{copy.a1}</p></article>)}</div>
        </div>
      </section>
      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">Private Label</p><h2>{copy.stockRoute}</h2></div><p>{copy.ctaCopy}</p></div>
        <div className="scope-grid">{product.customization.map((item) => <article key={item}><strong>{item}</strong><p>{copy.stockCopy}</p></article>)}</div>
      </section>
      {product.procurementNotes?.length ? <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">RFQ</p><h2>{copy.requestSample}</h2></div><p>{copy.ctaCopy}</p></div><div className="scope-grid">{product.procurementNotes.map((note) => <article key={note}><strong>{copy.requestSample}</strong><p>{note}</p></article>)}</div></div></section> : null}
      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">{copy.stockRoute}</p><h2>{copy.fiveTitle}</h2></div><p>{copy.fiveIntro}</p></div><div className="buyer-question-grid">{q(locale).map((item) => <article key={item.title}><strong>{item.title}</strong><p>{item.body}</p></article>)}</div></div></section>
      <section className="final-rfq editorial-rfq"><div className="shell rfq-layout"><div><p className="eyebrow eyebrow-light">{copy.requestSample}</p><h2>{product.name}</h2><p>{copy.ctaCopy}</p></div><Link className="button button-primary" href={`/contact?intent=sample&product=${product.slug}`}>{copy.requestSample}</Link></div></section>
    </>
  );
}
