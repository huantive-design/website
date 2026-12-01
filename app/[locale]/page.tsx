import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, q, t, type Locale } from "@/lib/i18n";
import { categories } from "@/lib/products";

type LocalePageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: t[locale].seoHomeTitle,
    description: t[locale].seoHomeDescription,
    alternates: { canonical: `/${locale}` },
  };
}

export default async function LocalizedHomePage({ params }: LocalePageProps) {
  const { locale: value } = await params;
  const locale = value as Locale;
  const copy = t[locale];
  const questions = q(locale);

  return (
    <>
      <section className="page-hero localized-hero">
        <div className="shell">
          <p className="eyebrow">{copy.heroEyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p>{copy.heroCopy}</p>
          <div className="button-row">
            <Link className="button button-primary" href="/contact?intent=sample">{copy.requestSample}</Link>
            <Link className="button button-secondary" href={`/${locale}/products`}>{copy.compareProducts}</Link>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div><p className="eyebrow">{copy.products}</p><h2>{copy.channelFit}</h2></div>
          <p>{copy.stockCopy}</p>
        </div>
        <div className="category-card-grid">
          {categories.map((category) => (
            <Link className="category-card" href={`/${locale}/products/category/${category.slug}`} key={category.slug}>
              <span className="category-card-body localized-card-body">
                <small>{copy.category}</small>
                <strong>{category.name}</strong>
                <em>{category.buyerNote}</em>
                <b>{copy.viewDetails} →</b>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading">
            <div><p className="eyebrow">{copy.stockRoute}</p><h2>{copy.fiveTitle}</h2></div>
            <p>{copy.fiveIntro}</p>
          </div>
          <div className="buyer-question-grid home-buyer-question-grid">
            {questions.map((item) => <article key={item.title}><strong>{item.title}</strong><p>{item.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="final-rfq editorial-rfq">
        <div className="shell rfq-layout">
          <div>
            <p className="eyebrow eyebrow-light">{copy.requestSample}</p>
            <h2>{copy.heroTitle}</h2>
            <p>{copy.ctaCopy}</p>
            <div className="rfq-badges"><span>{copy.badgeSamples}</span><span>{copy.badgeMoq}</span><span>{copy.badgePrivateLabel}</span><span>{copy.badgeReplenishment}</span></div>
          </div>
          <Link className="button button-primary" href="/contact?intent=sample">{copy.requestSample}</Link>
        </div>
      </section>
    </>
  );
}
