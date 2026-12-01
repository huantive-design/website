import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/InquiryForm";
import { ProductGallery } from "@/components/ProductGallery";
import { TrackedLink } from "@/components/TrackedLink";
import { getPost, type BlogPost } from "@/lib/blog";
import { isLocale, q, t, type Locale } from "@/lib/i18n";
import { getCategory, getProduct, products, productsByCategory, tradeTerms } from "@/lib/products";
import { breadcrumbSchema, categoryFaqSchema, itemListSchema, productSchema } from "@/lib/schema";

type PageProps = { params: Promise<{ locale: string; slug: string }> };
type ProductForCopy = NonNullable<ReturnType<typeof getProduct>>;

const productGuideMap: Record<string, string[]> = {
  "mini-massage-gun": ["private-label-massage-gun-moq-sample-cost-oem-options", "mini-vs-full-size-massage-gun-retail-channel", "massage-gun-private-label-packaging-customization"],
  "deep-tissue-massage-gun": ["private-label-massage-gun-moq-sample-cost-oem-options", "massage-gun-specifications-oem-sampling", "evaluate-massage-gun-noise-battery-performance"],
  "hot-cold-massage-gun": ["massage-gun-private-label-packaging-customization", "massage-gun-specifications-oem-sampling", "choose-massage-gun-manufacturer-private-label"],
  "wearable-neck-massager": ["compare-neck-massager-designs-wholesale-buyers", "wholesale-shiatsu-neck-massagers-specifications"],
  "shiatsu-neck-shoulder-massager": ["compare-neck-massager-designs-wholesale-buyers", "wholesale-shiatsu-neck-massagers-specifications"],
  "compression-leg-massager-boots": ["air-compression-recovery-boots-oem-sourcing", "build-wholesale-massage-device-product-range"],
};
const categoryGuideMap: Record<string, string[]> = {
  "massage-guns": ["private-label-massage-gun-moq-sample-cost-oem-options", "mini-vs-full-size-massage-gun-retail-channel", "massage-gun-specifications-oem-sampling"],
  "neck-shoulder-massagers": ["compare-neck-massager-designs-wholesale-buyers", "wholesale-shiatsu-neck-massagers-specifications"],
  "leg-massagers": ["air-compression-recovery-boots-oem-sourcing", "build-wholesale-massage-device-product-range"],
};
const sampleCheckpoints: Record<string, string[]> = {
  "massage-guns": ["Noise level and motor feel", "Battery and charging behavior", "Speed stability and attachment fit", "Grip comfort and retail packaging"],
  "neck-shoulder-massagers": ["Wearing comfort and skin contact", "Heat feel and mode logic", "Power or charging route", "Fabric finish, packaging and manual language"],
  "foot-massagers": ["Foot fit and coverage", "Heat comfort and air compression intensity", "Roller or kneading feel", "Appliance size, carton data and packaging protection"],
  "leg-massagers": ["Size range and coverage", "Pressure modes and controller logic", "Material comfort and storage route", "Battery or adapter route and packaging"],
  "massage-pillows-cushions": ["Body coverage and mounting method", "Heat option and power route", "Cushion or pillow firmness", "Retail box, fabric finish and carton data"],
  "targeted-body-massagers": ["Contact area and comfort", "Mode logic, heat or vibration feel", "Charging route and timer behavior", "Packaging format and claim-safe wording"],
  "hot-selling": ["Channel fit for your target buyer", "Sample comfort and function check", "Packaging and color route", "MOQ, replenishment and private-label scope"],
};

function productGuideSlugs(product: ProductForCopy) {
  return productGuideMap[product.slug] ?? categoryGuideMap[product.categorySlug] ?? ["build-wholesale-massage-device-product-range"];
}

function isBlogPost(post: BlogPost | undefined): post is BlogPost {
  return Boolean(post);
}

function localizedProductPath(locale: Locale, slug: string) {
  return `/${locale}/products/${slug}`;
}

export function generateStaticParams() {
  return ["de", "fr", "es"].flatMap((locale) => products.map((product) => ({ locale, slug: product.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!isLocale(locale) || !product) return {};
  return { title: `${product.name} | ${t[locale].seoHomeTitle}`, description: product.metaDescription, alternates: { canonical: `/${locale}/products/${product.slug}` } };
}

export default async function LocalizedProductPage({ params }: PageProps) {
  const { locale: value, slug } = await params;
  if (!isLocale(value)) notFound();
  const locale = value as Locale;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.categorySlug);
  const copy = t[locale];
  const related = productsByCategory(product.categorySlug).filter((item) => item.slug !== product.slug).slice(0, 3);
  const sourcingGuides = productGuideSlugs(product).map((guideSlug) => getPost(guideSlug)).filter(isBlogPost);
  const productH1 = product.specs?.model ? `${product.specs.model} ${product.name} for OEM & Wholesale` : `${product.name} Manufacturer for OEM & Private Label Programs`;
  const procurementNotes = product.procurementNotes ?? [product.buyerSummary ?? product.summary, "Model-specific electrical, dimensional and packing data are confirmed before quotation.", "Compliance documents, plug or voltage requirements, manual language and packaging artwork should be confirmed against the destination market."];
  const faqs = product.faqs ?? [
    { q: `Can HUANTIVE manufacture ${product.name.toLowerCase()} for private-label programs?`, a: `Yes. HUANTIVE supports OEM, ODM and private-label sourcing for this ${product.category.toLowerCase()} platform. Logo, colour, packaging, manual language and market configuration are confirmed against order volume and the selected model.` },
    { q: `Which specifications are available for ${product.name}?`, a: product.specs ? "The page displays model number, electrical data, size and packing information needed for quotation review." : "Buyers can request selected-model specification, electrical data, packaging data and documentation scope with the quotation." },
    { q: "What should a buyer include in the RFQ?", a: "Send target quantity, destination market, required plug or voltage, logo and packaging needs, sample request, launch timeline and any retailer compliance checklist." },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema(product.name, product.summary, { model: product.specs?.model, colors: product.specs?.colors, battery: product.specs?.battery, power: product.specs?.power, productSize: product.specs?.productSize, weight: product.specs?.netGrossWeight, packageSize: product.specs?.packageSize, cartonSize: product.specs?.cartonSize, cartonWeight: product.specs?.cartonWeight, images: product.images.slice(0, 3), category: product.category, url: `/${locale}/products/${product.slug}` })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema(sourcingGuides.map((guide) => ({ name: guide.title, path: `/${locale}/blog/${guide.slug}` })))) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: copy.home, path: `/${locale}` }, { name: copy.products, path: `/${locale}/products` }, { name: product.category, path: `/${locale}/products/category/${product.categorySlug}` }, { name: product.name, path: `/${locale}/products/${product.slug}` }])) }} />

      <section className="product-hero section"><div className="shell product-hero-rfq-strip"><div><span>Stock, sample &amp; MOQ</span><strong>{copy.badgeSamples}</strong><small>{copy.a4}</small></div><TrackedLink className="button button-primary" href={`/contact?intent=sample&product=${product.slug}`} tracking={{ event: "quote_click", category: "product_hero_top", label: product.slug }}>{copy.requestSample}</TrackedLink></div><div className="shell product-hero-grid"><ProductGallery images={product.images} alts={product.imageAlts} productName={product.name} /><div className="product-info"><nav className="crumbs" aria-label="Breadcrumb"><Link href={`/${locale}/products`}>{copy.products}</Link><span aria-hidden="true">/</span><Link href={`/${locale}/products/category/${product.categorySlug}`}>{product.category}</Link></nav><p className="product-seo-kicker">{product.primaryKeyword}</p><h1>{productH1}</h1><p className="hero-lede">{product.buyerSummary ?? product.summary}</p><div className="tag-list">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><dl className="quick-specs">{product.specs?.model ? <div><dt>Model</dt><dd>{product.specs.model}</dd></div> : null}<div><dt>Product category</dt><dd><Link href={`/${locale}/products/category/${product.categorySlug}`}>{product.category}</Link></dd></div><div><dt>Stock / sample / MOQ</dt><dd>{copy.a2} {copy.a4}</dd></div><div><dt>Business model</dt><dd>OEM / ODM / private label</dd></div></dl><div className="button-row product-cta-row hero-cta-visible"><TrackedLink className="button button-primary" href={`/contact?intent=sample&product=${product.slug}`} tracking={{ event: "quote_click", category: "product_hero", label: `${product.slug}:sample` }}>{copy.requestSample}</TrackedLink><TrackedLink className="button button-secondary" href={`/contact?intent=oem&product=${product.slug}`} tracking={{ event: "quote_click", category: "product_hero", label: `${product.slug}:oem` }}>Ask OEM Options</TrackedLink></div><p className="quote-promise">{copy.ctaCopy}</p><div className="buyer-summary-card" aria-label="B2B sourcing summary"><div><span>Best-fit channels</span><strong>{product.applications.slice(0, 3).join(" / ")}</strong></div><div><span>Stocked trial route</span><strong>{copy.badgeSamples}</strong></div><div><span>MOQ and replenishment</span><strong>{copy.badgeMoq} + {copy.badgeReplenishment}</strong></div><div><span>Private label</span><strong>{copy.badgePrivateLabel}</strong></div></div></div></div></section>

      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Product overview</p><h2>{product.name} sourcing overview.</h2></div><p>{copy.stockCopy}</p></div><div className="procurement-copy">{procurementNotes.map((note) => <p key={note}>{note}</p>)}</div><div className="seo-asset-grid" aria-label="Procurement decision details"><article><span>01</span><strong>Model and specifications</strong><p>{copy.specs}: compare model, electrical, package and carton data before samples.</p></article><article><span>02</span><strong>Accessories and packaging</strong><p>Confirm accessories, manual language, box artwork, carton data and private-label packaging.</p></article><article><span>03</span><strong>OEM / ODM scope</strong><p>{product.customization.join(", ")} can be reviewed against volume, tooling, lead time and market requirements.</p></article><article><span>04</span><strong>Compliance documents</strong><p>Documents are checked by exact model, certificate holder, standard, issue date and destination market.</p></article></div><div className="due-grid">{product.features.map((feature) => <div key={feature}><span>✓</span>{feature}</div>)}</div></div></section>

      {product.specs ? <section className="section shell" id="specifications"><div className="section-heading"><div><p className="eyebrow">Technical specification</p><h2>Verified data for model {product.specs.model}.</h2></div><p>Electrical, dimensional and packaging data for this model. Values are confirmed again on the pro-forma invoice for your destination market.</p></div><div className="spec-table"><table><tbody><tr><th scope="row">Model number</th><td>{product.specs.model}</td></tr>{product.specs.colors ? <tr><th scope="row">Standard colours</th><td>{product.specs.colors}</td></tr> : null}{product.specs.battery ? <tr><th scope="row">Battery</th><td>{product.specs.battery}</td></tr> : null}{product.specs.power ? <tr><th scope="row">Rated power / voltage</th><td>{product.specs.power}</td></tr> : null}{product.specs.productSize ? <tr><th scope="row">Product size</th><td>{product.specs.productSize}</td></tr> : null}{product.specs.netGrossWeight ? <tr><th scope="row">Net / gross weight</th><td>{product.specs.netGrossWeight}</td></tr> : null}{product.specs.packageSize ? <tr><th scope="row">Package size</th><td>{product.specs.packageSize}</td></tr> : null}{product.specs.cartonSize ? <tr><th scope="row">Carton size and quantity</th><td>{product.specs.cartonSize}</td></tr> : null}{product.specs.cartonWeight ? <tr><th scope="row">Carton weight</th><td>{product.specs.cartonWeight}</td></tr> : null}</tbody></table></div></section> : null}

      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Ordering terms</p><h2>Factory terms for this product range.</h2></div><p>{copy.ctaCopy}</p></div><dl className="terms-grid"><div><dt>Sample &amp; MOQ</dt><dd>{tradeTerms.moqBranding}</dd></div><div><dt>Customization scope</dt><dd>{tradeTerms.moqColor}</dd></div><div><dt>Production lead time</dt><dd>{tradeTerms.leadTime}</dd></div><div><dt>Warranty</dt><dd>{tradeTerms.warranty}</dd></div><div><dt>Accessory set</dt><dd>{tradeTerms.accessoryScope}</dd></div><div><dt>Packaging scope</dt><dd>{tradeTerms.packagingScope}</dd></div><div><dt>Compliance scope</dt><dd>{tradeTerms.complianceScope}</dd></div><div><dt>Payment — bulk</dt><dd>{tradeTerms.paymentBulk}</dd></div><div><dt>Payment — small order</dt><dd>{tradeTerms.paymentSmall}</dd></div></dl></div></section>

      <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Target channels</p><h2>Best-fit B2B applications.</h2></div><p>{copy.channelFit}</p></div><div className="application-grid">{product.applications.map((item) => <article key={item}><strong>{item}</strong><p>{copy.a1}</p></article>)}</div></section>

      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">{copy.fiveTitle}</p><h2>What this page confirms before inquiry.</h2></div><p>{copy.fiveIntro}</p></div><div className="buyer-question-grid">{q(locale).map((item) => <article key={item.title}><strong>{item.title}</strong><p>{item.body}</p></article>)}</div></div></section>

      <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Sample checklist</p><h2>What buyers should test before bulk orders.</h2></div><p>These checks turn product interest into a clearer sample request.</p></div><div className="due-grid">{(sampleCheckpoints[product.categorySlug] ?? sampleCheckpoints["hot-selling"]).map((item) => <div key={item}><span>✓</span>{item}</div>)}</div></section>

      <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Buyer FAQ</p><h2>{product.name} OEM sourcing questions.</h2></div><p>Answers focus on model-specific quotation details and the factory sourcing workflow.</p></div><div className="faq-list">{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div></section>

      <section className="section dark-section"><div className="shell split-grid"><div><p className="eyebrow eyebrow-light">Customization</p><h2>Adapt the platform to your program.</h2><p>{copy.ctaCopy}</p><Link className="button button-light" href="/oem-odm">See the OEM process →</Link></div><div className="capability-grid">{product.customization.map((item) => <span key={item}>{item}</span>)}</div></div></section>

      <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Buyer due diligence</p><h2>Information supplied with your quotation.</h2></div><p>{copy.stockCopy}</p></div><div className="due-grid">{["Selected-model technical specification", "Stock-supported sample route", "Packaging, carton and loading data", "Flexible MOQ discussion and trial-order route", "Repeat replenishment and quality-control scope", "Branding and private-label configuration options"].map((item) => <div key={item}><span>✓</span>{item}</div>)}</div><p className="compliance-notice">Certificates and test reports apply only to the companies, models, samples, materials, standards and dates identified in each document.</p></section>

      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">RFQ checklist</p><h2>Send the details buyers usually compare.</h2></div><p>{copy.ctaCopy}</p></div><div className="scope-grid"><article><strong>Product, sample and MOQ</strong><p>Target model, estimated quantity, sample requirement, customization scope and expected launch window.</p></article><article><strong>Market and compliance</strong><p>Destination country, voltage or plug needs, document requirements and retailer onboarding checks.</p></article><article><strong>Branding scope</strong><p>Logo, colour, manual language, packaging artwork, accessory set and any private-label changes.</p></article></div><div className="product-seo-links" aria-label="Product sourcing links"><Link href={`/${locale}/products/category/${product.categorySlug}`}>Compare OEM models</Link>{sourcingGuides.slice(0, 2).map((guide) => <Link key={guide.slug} href={`/${locale}/blog/${guide.slug}`}>{guide.title}</Link>)}<Link href="/oem-odm">Review OEM / ODM process</Link><Link href={`/contact?intent=sample&product=${product.slug}`}>{copy.requestSample}</Link></div></div></section>

      {sourcingGuides.length > 0 ? <section className="section shell"><div className="section-heading"><div><p className="eyebrow">Sourcing guides</p><h2>Buyer guides connected to this product.</h2></div><p>{copy.blogIntro}</p></div><div className="guide-link-grid">{sourcingGuides.map((guide) => <Link className="guide-link-card" key={guide.slug} href={`/${locale}/blog/${guide.slug}`}><small>{guide.primaryKeyword}</small><strong>{guide.title}</strong><b>{copy.readGuide} →</b></Link>)}</div></section> : null}

      {related.length > 0 ? <section className="section section-muted related-products"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Same category</p><h2>Related {category?.name.toLowerCase()}.</h2></div><Link href={`/${locale}/products/category/${product.categorySlug}`}>{copy.viewDetails} →</Link></div><div className="related-product-grid">{related.map((item) => <Link className="related-product-card" key={item.slug} href={localizedProductPath(locale, item.slug)}><span className="related-product-thumb"><Image src={item.images[0]} alt={`${item.name} product image`} fill sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" /></span><span className="related-product-copy"><strong>{item.name}</strong><small>{item.summary}</small><b>{copy.viewDetails} →</b></span></Link>)}</div></div></section> : null}

      <section className="section final-rfq"><div className="shell rfq-layout"><div><p className="eyebrow eyebrow-light">Factory quote</p><h2>{copy.requestSample}</h2><p>{copy.ctaCopy}</p></div><InquiryForm compact defaultProduct={product.name} defaultIntent="sample" defaultMessage={`Please send the sample trial option, negotiable MOQ scope, lead time, packaging options and applicable compliance documents for ${product.name}.`} /></div></section>
    </>
  );
}
