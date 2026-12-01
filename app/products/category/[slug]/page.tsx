import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/InquiryForm";
import { ProductCard } from "@/components/ProductCard";
import { BlogPost, getPost } from "@/lib/blog";
import { categories, getCategory, productsByCategory } from "@/lib/products";
import { breadcrumbSchema, categoryFaqSchema, itemListSchema } from "@/lib/schema";

type CategoryPageProps = { params: Promise<{ slug: string }> };

const categoryGuideMap: Record<string, string[]> = {
  "massage-guns": [
    "private-label-massage-gun-moq-sample-cost-oem-options",
    "mini-vs-full-size-massage-gun-retail-channel",
    "massage-gun-specifications-oem-sampling",
    "choose-massage-gun-manufacturer-private-label",
  ],
  "neck-shoulder-massagers": ["compare-neck-massager-designs-wholesale-buyers", "wholesale-shiatsu-neck-massagers-specifications"],
  "leg-massagers": ["calf-compression-sleeves-vs-recovery-boots", "air-compression-recovery-boots-oem-sourcing", "build-wholesale-massage-device-product-range"],
  "foot-massagers": ["shiatsu-vs-air-compression-foot-massagers", "foot-and-calf-massager-vs-foot-only-models", "build-wholesale-massage-device-product-range"],
  "massage-pillows-cushions": ["massage-pillow-vs-full-back-massage-cushion", "wholesale-massage-cushions-features-carton-data", "build-wholesale-massage-device-product-range"],
  "targeted-body-massagers": ["quality-documents-massage-device-buyers-request"],
};

function isBlogPost(post: BlogPost | undefined): post is BlogPost {
  return Boolean(post);
}

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.metaTitle,
    description: category.metaDescription,
    alternates: { canonical: `/products/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = productsByCategory(category.slug);
  const sourcingGuides = (categoryGuideMap[category.slug] ?? []).map((guideSlug) => getPost(guideSlug)).filter(isBlogPost);
  const categoryChannelNotes: Record<string, { channel: string; fit: string; buyerFocus: string }[]> = {
    "massage-guns": [
      { channel: "Sports recovery retail", fit: "Full-size, thermal or cooling-positioned massage guns", buyerFocus: "Noise, battery, accessory set, grip comfort and sample consistency" },
      { channel: "Gift and travel retail", fit: "Mini massage guns and compact color options", buyerFocus: "Packaging, color, portability, stocked sampling and MOQ flexibility" },
      { channel: "Private-label brands", fit: "Existing catalog models for faster launch", buyerFocus: "Logo, packaging, manual language, repeat supply and channel-safe claims" },
    ],
    "neck-shoulder-massagers": [
      { channel: "Wellness retail", fit: "Wearable and wrap-style neck platforms", buyerFocus: "Comfort, heat feel, power route, fabric finish and simple sample testing" },
      { channel: "Corporate gifting", fit: "Compact cordless or gift-box-ready formats", buyerFocus: "Stocked samples, packaging route, color discussion and MOQ flexibility" },
      { channel: "E-commerce brands", fit: "Feature-rich neck massagers with clear comparison points", buyerFocus: "Mode logic, charging, imagery, manual language and repeat replenishment" },
    ],
    "foot-massagers": [
      { channel: "Home wellness retail", fit: "Foot-only and foot-plus-calf platforms", buyerFocus: "Heat, air compression, roller comfort, appliance size and carton planning" },
      { channel: "Senior-care channels", fit: "Seated-use foot massagers with simple operation", buyerFocus: "Control clarity, comfort, sample checks and conservative wording" },
      { channel: "Wholesale distributors", fit: "Stock-supported model comparison", buyerFocus: "Flexible MOQ, sample route, carton data and repeat supply planning" },
    ],
    "leg-massagers": [
      { channel: "Sports recovery retail", fit: "Calf sleeves and recovery boot platforms", buyerFocus: "Coverage, pressure modes, sizing, controller route and sample fit" },
      { channel: "Training facilities", fit: "Recovery products for repeated use cases", buyerFocus: "Material comfort, cleaning expectations, storage and replenishment" },
      { channel: "Private-label recovery brands", fit: "Stocked compression formats", buyerFocus: "Logo, packaging, manual, MOQ and repeat supply after model confirmation" },
    ],
    "massage-pillows-cushions": [
      { channel: "Home comfort retail", fit: "Massage pillows and full-back seat cushions", buyerFocus: "Body coverage, heat, mounting method, power route and upholstery finish" },
      { channel: "Gift programs", fit: "Compact heated pillows and easy-to-package formats", buyerFocus: "Stocked sampling, gift box route, color discussion and MOQ flexibility" },
      { channel: "Office wellness", fit: "Chair-mounted cushions and desk-use products", buyerFocus: "Fit dimensions, control logic, comfort and repeat replenishment" },
    ],
    "targeted-body-massagers": [
      { channel: "Focused wellness retail", fit: "Hand, lumbar, ankle and facial formats", buyerFocus: "Comfort, charging, mode logic, packaging and claim-safe positioning" },
      { channel: "E-commerce testing", fit: "Compact stocked models for niche listings", buyerFocus: "Sample checks, imagery, color discussion and flexible MOQ" },
      { channel: "Private-label programs", fit: "Selected targeted models", buyerFocus: "Logo, manual, packaging and replenishment after sample approval" },
    ],
    "hot-selling": [
      { channel: "Small wholesale testing", fit: "Popular stocked massage and wellness models", buyerFocus: "Sample availability, flexible MOQ, product fit and quotation-ready data" },
      { channel: "Gift and retail programs", fit: "Compact or visually clear products", buyerFocus: "Packaging, color, channel fit and repeat replenishment" },
      { channel: "Private-label starters", fit: "Existing models before deeper customization", buyerFocus: "Logo, manual, packaging discussion and stable supply planning" },
    ],
  };
  const categoryChannels = categoryChannelNotes[category.slug] ?? [];
  const massageGunComparison = category.slug === "massage-guns" ? items.map((product) => ({
    product,
    role:
      product.slug === "mini-massage-gun"
        ? "Compact retail, gifting and travel programs"
        : product.slug === "deep-tissue-massage-gun"
          ? "Full-size sports recovery and distributor ranges"
          : product.slug === "hot-cold-massage-gun"
            ? "Thermal-feature differentiation for premium recovery lines"
            : product.slug === "cooling-massage-gun"
              ? "Cooling-positioned performance retail and specialist channels"
              : "Massage gun sourcing program",
  })) : [];

  const faqs = [
    {
      q: `Do you support OEM and private label for ${category.name.toLowerCase()}?`,
      a: "Yes. Logo, color, material, packaging and market configuration are developed against the selected model. Tooling-level changes are quoted separately after the brief is confirmed.",
    },
    {
      q: "What is the minimum order quantity?",
      a: "Sample trial orders are supported across the product range. MOQ is flexible and confirmed in writing by exact model, target quantity, customization scope and destination market.",
    },
    {
      q: "Can we order samples before production?",
      a: "Sample support is available for evaluation. Sample lead time, cost and deduction policy are confirmed per model before the order is placed.",
    },
    {
      q: "Which compliance documents can you provide?",
      a: "Available certificates, declarations and test reports are reviewed against the selected model, configuration, certificate holder, standard, issue date and destination market before quotation or shipment.",
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: category.name, path: `/products/category/${category.slug}` },
      ])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema(sourcingGuides.map((guide) => ({ name: guide.title, path: `/blog/${guide.slug}` })))) }} />

      <section className="category-hero">
        <div className="category-hero-media"><Image src={category.image} alt={`${category.name} manufactured for OEM programs`} fill priority sizes="100vw" /></div>
        <div className="shell category-hero-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/products">Products</Link><span aria-hidden="true">/</span><b>{category.name}</b>
          </nav>
          <h1>{category.heading}</h1>
          <p>{category.intro}</p>
          <div className="button-row">
            <Link className="button button-primary" href={`/contact?intent=sample&category=${category.slug}`}>Request Sample &amp; MOQ</Link>
            <Link className="button button-light" href="#buyer-channels">Choose by channel</Link>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading">
          <div><p className="eyebrow">{items.length} product platforms</p><h2>Available platforms in this category.</h2></div>
          <p>Every platform below uses actual product imagery. Specifications, sample route, negotiable MOQ and compliance scope are confirmed against the exact model you quote.</p>
        </div>
        <div className="product-grid">{items.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div>
      </section>

      <section className="section shell" id="buyer-channels">
        <div className="section-heading">
          <div><p className="eyebrow">Buyer channel fit</p><h2>Choose {category.name.toLowerCase()} by sales channel.</h2></div>
          <p>Use this section to answer the first sourcing question: which stocked product format fits your target customer, then request samples and a flexible MOQ discussion.</p>
        </div>
        <div className="channel-fit-grid">
          {categoryChannels.map((item) => (
            <article key={item.channel}>
              <strong>{item.channel}</strong>
              <span>{item.fit}</span>
              <p>{item.buyerFocus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading">
            <div><p className="eyebrow">Stock, sample and replenishment route</p><h2>Start with samples, then plan wholesale or private label.</h2></div>
            <p>Stock-supported models are available for sample evaluation. MOQ is flexible and confirmed by exact model, quantity, packaging, customization scope and destination market before quotation.</p>
          </div>
          <div className="scope-grid">
            <article><strong>Stocked model testing</strong><p>Shortlist available product formats for sample checks before committing to a larger retail or distributor order.</p></article>
            <article><strong>Sample and MOQ discussion</strong><p>Confirm sample route, target quantity, color or packaging needs and flexible MOQ scope by selected model.</p></article>
            <article><strong>Replenishment and private label</strong><p>After model approval, factory capacity supports repeat wholesale supply and private-label discussions by order scope.</p></article>
          </div>
          <div className="buyer-question-grid category-buyer-question-grid" aria-label="Five category sourcing questions">
            <article><strong>Which sales channel fits?</strong><p>Use the channel notes above to match {category.name.toLowerCase()} with retail, e-commerce, distributor, gift, recovery or private-label programs.</p></article>
            <article><strong>Can I test stocked models?</strong><p>Start with stock-supported product formats for sample checks before a larger order.</p></article>
            <article><strong>Are samples supported?</strong><p>Request sample evaluation for comfort, function, packaging and market fit before bulk planning.</p></article>
            <article><strong>Is MOQ flexible?</strong><p>MOQ is confirmed by exact model, quantity, packaging, customization scope and destination market.</p></article>
            <article><strong>Can I replenish or private label?</strong><p>Plan repeat supply, logo, manual and packaging options after the selected model is approved.</p></article>
          </div>
        </div>
      </section>

      {massageGunComparison.length > 0 ? (
        <section className="section shell">
          <div className="section-heading">
            <div><p className="eyebrow">Massage gun comparison</p><h2>Choose by model role and verified data.</h2></div>
            <p>Mini, deep tissue, hot-cold and cooling-positioned massage guns should not use the same purchase story. Compare the model role, available specifications and missing confirmation points before requesting samples.</p>
          </div>
          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead><tr><th>Platform</th><th>Best-fit buyer role</th><th>Available proof on page</th><th>Quotation focus</th></tr></thead>
              <tbody>
                {massageGunComparison.map(({ product, role }) => (
                  <tr key={product.slug}>
                    <th scope="row"><Link href={`/products/${product.slug}`}>{product.name}</Link></th>
                    <td>{role}</td>
                    <td>{product.specs ? [product.specs.model, product.specs.battery, product.specs.power, product.specs.cartonSize].filter(Boolean).join("; ") : product.features.slice(0, 3).join("; ")}</td>
                    <td>{product.slug === "hot-cold-massage-gun" ? "Confirm thermal-head model, temperature range, runtime, battery, package size and carton data before comparing quotations." : "Confirm logo or packaging MOQ, sample route, accessory scope, lead time and destination-market documents for the selected model."}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading">
            <div><p className="eyebrow">Buyer guide</p><h2>How to evaluate {category.name.toLowerCase()} for sourcing.</h2></div>
            <p>Use this category page to shortlist models before asking for samples, quotations or private-label changes.</p>
          </div>
          <div className="scope-grid">
            <article><strong>Channel fit</strong><p>Confirm whether the selected product format fits gift, retail, e-commerce, recovery, distributor or private-label channels.</p></article>
            <article><strong>Sample and MOQ route</strong><p>Start from stock-supported sample checks, then confirm flexible MOQ by exact model, quantity, packaging and customization scope.</p></article>
            <article><strong>Replenishment and private label</strong><p>Ask for model-level specifications, carton data, repeat supply route, logo or packaging options and applicable documents.</p></article>
          </div>
          {sourcingGuides.length > 0 ? (
            <div className="guide-link-grid category-guide-links">
              {sourcingGuides.map((guide) => (
                <Link className="guide-link-card" href={`/blog/${guide.slug}`} key={guide.slug}>
                  <small>{guide.primaryKeyword}</small>
                  <strong>{guide.title}</strong>
                  <b>Read buyer guide →</b>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">Buyer questions</p><h2>{category.name} sourcing FAQ</h2></div></div>
        <div className="faq-list">
          {faqs.map((faq) => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">Other categories</p><h2>Continue sourcing.</h2></div></div>
        <div className="category-link-grid">
          {categories.filter((item) => item.slug !== category.slug).map((item) => (
            <Link key={item.slug} href={`/products/category/${item.slug}`}>
              <span className="category-link-thumb"><Image src={item.image} alt="" fill sizes="120px" /></span>
              <strong>{item.name}</strong><small>{item.buyerNote}</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="final-rfq editorial-rfq">
        <div className="shell rfq-layout">
          <div>
            <p className="eyebrow eyebrow-light">Category inquiry</p>
            <h2>Source {category.name.toLowerCase()} directly.</h2>
            <p>Share the target model, estimated quantity, destination market and customization scope.</p>
            <div className="rfq-badges"><span>Sample support</span><span>OEM & ODM</span><span>Europe & North America</span></div>
          </div>
          <InquiryForm compact />
        </div>
      </section>
    </>
  );
}
