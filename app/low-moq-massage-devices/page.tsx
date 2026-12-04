import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";
import { breadcrumbSchema, categoryFaqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Low MOQ Massage Devices | Stock Samples & Custom First Orders | HUANTIVE",
  description:
    "Request low-MOQ feasibility for stocked massage devices, sample trial orders, private-label packaging and OEM first orders. Exact MOQ is confirmed by model, quantity and customization scope.",
  alternates: { canonical: "/low-moq-massage-devices" },
};

const trialProducts = ["mini-massage-gun", "wearable-neck-massager", "air-compression-leg-massager", "shiatsu-foot-massager-machine", "heated-massage-pillow", "eye-massager-with-heat"].map((slug) => products.find((product) => product.slug === slug)).filter((product): product is (typeof products)[number] => Boolean(product));

const routes = [
  { title: "Stock sample trial", copy: "Use available product platforms to test comfort, function, packaging and channel fit before a larger purchase plan.", href: "/products/category/hot-selling" },
  { title: "Low-MOQ first order", copy: "Ask whether a selected model can support a smaller first wholesale order. Exact MOQ is confirmed by model, quantity and customization scope.", href: "/wholesale" },
  { title: "Private-label first range", copy: "Start with logo, packaging and manual requirements on an existing product platform before considering deeper ODM changes.", href: "/private-label" },
  { title: "Deep OEM / ODM project", copy: "Use this route when the product requires function, tooling, structure or firmware changes beyond ordinary branding.", href: "/oem-odm" },
];

const faqs = [
  { q: "Do you offer low MOQ massage devices?", a: "Low-MOQ feasibility can be reviewed for selected stock-supported massage devices. Exact MOQ is confirmed by model, quantity, packaging, customization scope and destination market." },
  { q: "Can I test samples before a wholesale order?", a: "Yes. Stock-supported models can be requested for sample evaluation before buyers plan larger wholesale, private-label or OEM orders." },
  { q: "What information helps confirm MOQ faster?", a: "Send target product, estimated quantity, sample need, market, packaging requirements, logo scope and launch timing. This lets the quotation team confirm a realistic route instead of a generic answer." },
  { q: "Is low MOQ the same as custom ODM development?", a: "No. Low-MOQ or first-order feasibility usually works best on existing models. Deep ODM development may require higher commitment because tooling, engineering and validation work are different." },
];

export default function LowMoqMassageDevicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Low MOQ Massage Devices", path: "/low-moq-massage-devices" }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categoryFaqSchema(faqs)) }} />

      <section className="page-hero">
        <div className="shell split-grid">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><b>Low MOQ</b></nav>
            <p className="eyebrow">Stock type + custom type purchasing path</p>
            <h1>Low MOQ massage devices for sample trials and custom first orders.</h1>
            <p>Start with stock-supported massage device samples, then confirm whether the selected model can support a low-MOQ first order, wholesale replenishment, private-label packaging or deeper OEM / ODM customization.</p>
            <div className="button-row">
              <Link className="button button-primary" href="/contact?intent=low-moq">Request low-MOQ feasibility</Link>
              <Link className="button button-secondary" href="/products">Compare stock products</Link>
            </div>
          </div>
          <div className="page-hero-media"><Image src="/products/11/image-1.jpg" alt="Low MOQ massage gun sample and custom order route" fill sizes="(max-width: 900px) 100vw, 44vw" priority /></div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">Purchase routes</p><h2>Choose the route before asking for price.</h2></div><p>MOQ, lead time and custom scope depend on whether the buyer needs stock samples, a first wholesale order, private-label packaging or deeper ODM development.</p></div>
        <div className="scope-grid">{routes.map((route) => <article key={route.title}><strong>{route.title}</strong><p>{route.copy}</p><Link href={route.href}>View route →</Link></article>)}</div>
      </section>

      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading"><div><p className="eyebrow">Stock-supported candidates</p><h2>Models buyers can shortlist for first evaluation.</h2></div><p>These products are suitable starting points for sample evaluation and first-order discussions. Exact availability and MOQ are confirmed before quotation.</p></div>
          <div className="product-grid">{trialProducts.map((product, index) => <ProductCard key={product.slug} product={product} index={index} />)}</div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-heading"><div><p className="eyebrow">Category fit</p><h2>Low MOQ feasibility depends on product type.</h2></div><p>Smaller handheld formats and existing packaging routes are usually easier to evaluate first. Larger appliances and deep customization need more model-specific review.</p></div>
        <div className="category-link-grid">{categories.map((category) => <Link key={category.slug} href={`/products/category/${category.slug}`}><strong>{category.name}</strong><small>{category.buyerNote}</small></Link>)}</div>
      </section>

      <section className="section section-muted"><div className="shell"><div className="section-heading"><div><p className="eyebrow">FAQ</p><h2>Low MOQ massage device questions.</h2></div></div><div className="faq-list">{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div></div></section>

      <section className="section final-rfq"><div className="shell rfq-layout"><div><p className="eyebrow eyebrow-light">Low MOQ quote</p><h2>Ask for stock sample, first-order MOQ and custom options.</h2><p>Send product direction, estimated quantity, market and custom scope. We will reply with model fit, sample route, MOQ feasibility, packaging options and document scope.</p></div><InquiryForm compact defaultIntent="low-moq" defaultMessage="Please send the stock sample route, low-MOQ first order feasibility, private-label packaging options, lead time and applicable compliance documents for my target massage device range." /></div></section>
    </>
  );
}
