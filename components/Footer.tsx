import Image from "next/image";
import Link from "next/link";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { TrackedLink } from "@/components/TrackedLink";
import { categories } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <Link className="brand brand-light" href="/"><span className="brand-mark"><Image src="/brand/huantive-logo.jpg" alt="" width={30} height={30} /></span>{site.name}</Link>
          <p>{site.tagline} for global B2B programs.</p>
        </div>
        <div><h3>Product categories</h3>{categories.map((category) => <Link key={category.slug} href={`/products/category/${category.slug}`}>{category.name}</Link>)}</div>
        <div><h3>Company</h3><Link href="/products">All Products</Link><Link href="/oem-odm">OEM & ODM</Link><Link href="/sourcing">Sourcing</Link><Link href="/private-label">Private Label</Link><Link href="/wholesale">Wholesale</Link><Link href="/compliance">Compliance</Link><Link href="/blog">Blog</Link><Link href="/our-story">Our Story</Link><Link href="/manufacturing">Manufacturing</Link><Link href="/quality">Quality</Link></div>
        <div className="footer-connect">
          <h3>Contact us</h3>
          <TrackedContactLink href={`mailto:${site.email}`} event="email_click" category="footer_contact" label="email">
            <span className="connect-label">Email</span>
            <span className="connect-value">{site.email}</span>
          </TrackedContactLink>
          <TrackedContactLink href={whatsappLink} target="_blank" rel="noopener noreferrer" event="whatsapp_click" category="footer_contact" label="whatsapp">
            <span className="connect-label">WhatsApp</span>
            <span className="connect-value">{site.whatsapp}</span>
          </TrackedContactLink>
          <TrackedLink className="connect-cta" href="/contact?intent=quotation" tracking={{ event: "quote_click", category: "footer", label: "request_quote" }}>Request a quote →</TrackedLink>
        </div>
      </div>
      <div className="shell footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>{site.manufacturer}</span></div>
    </footer>
  );
}
