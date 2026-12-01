"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { TrackedContactLink } from "@/components/TrackedContactLink";
import { TrackedLink } from "@/components/TrackedLink";
import { isLocale, localizedPath, type Locale } from "@/lib/i18n";
import { categories } from "@/lib/products";
import { megaMenuSolutions, navigation, site, whatsappLink } from "@/lib/site";

export function Header() {
  const pathname = usePathname() || "/";
  const currentLocale = pathname.split("/").filter(Boolean)[0];
  const localePrefix = isLocale(currentLocale) ? (currentLocale as Locale) : null;
  const hrefFor = (href: string) => {
    if (!localePrefix) return href;
    if (href === "/" || href === "/products" || href.startsWith("/products/") || href === "/blog" || href.startsWith("/blog/")) {
      return localizedPath(href, localePrefix);
    }
    return href;
  };
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [banner, setBanner] = useState(true);
  const close = () => { setOpen(false); setMega(false); };
  // Hover-to-open applies only to pointer-precise desktop widths; on mobile the
  // arrow button is the single toggle, otherwise hover and click cancel out.
  const canHover = () => typeof window !== "undefined" && window.matchMedia("(min-width: 981px) and (hover: hover) and (pointer: fine)").matches;

  return (
    <>
      {banner && (
        <div className="promo-bar">
          <div className="shell promo-inner">
            <p>OEM &amp; ODM massage device programs for Europe and North America — <TrackedLink href="/contact?intent=quotation" tracking={{ event: "quote_click", category: "promo_bar", label: "request_quote" }}>request a quote</TrackedLink></p>
            <button type="button" onClick={() => setBanner(false)} aria-label="Dismiss announcement">×</button>
          </div>
        </div>
      )}
      <header className="site-header" onMouseLeave={() => { if (canHover()) setMega(false); }}>
        <div className="shell header-inner">
          <Link className="brand" href={hrefFor("/")} aria-label={`${site.name} home`} onClick={close}>
            <span className="brand-mark" aria-hidden="true"><Image src="/brand/huantive-logo.jpg" alt="" width={30} height={30} /></span><span className="brand-wordmark">{site.name}</span>
          </Link>

          <nav id="main-navigation" className={open ? "nav open" : "nav"}>
            {navigation.map((item) =>
              item.hasMega ? (
                <div className="nav-parent" key={item.label} onMouseEnter={() => { if (canHover()) setMega(true); }}>
                   <Link href={hrefFor(item.href)} onClick={close}>{item.label}</Link>
                  <button className="nav-expand" onClick={() => setMega(!mega)} onKeyDown={(event) => { if (event.key === "Escape") setMega(false); }} aria-expanded={mega} aria-controls="product-mega">
                    <span className="sr-only">Toggle product categories</span>
                    <i aria-hidden="true" />
                  </button>
                </div>
              ) : (
                 <Link key={item.label} href={hrefFor(item.href)} onClick={close}>{item.label}</Link>
              ),
            )}

            <div id="product-mega" className={mega ? "mega open" : "mega"}>
              <div className="shell mega-inner">
                <div className="mega-categories">
                  <p className="mega-title">Shop by product category</p>
                  <div className="mega-grid">
                    {categories.map((category) => (
                       <Link key={category.slug} href={hrefFor(`/products/category/${category.slug}`)} onClick={close}>
                        <span className="mega-thumb"><Image src={category.image} alt="" fill sizes="64px" /></span>
                        <span className="mega-copy"><strong>{category.name}</strong><small>{category.buyerNote}</small></span>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="mega-side">
                  <p className="mega-title">Sourcing programs</p>
                  {megaMenuSolutions.map((item) => (
                     <Link key={item.label} href={hrefFor(item.href)} onClick={close}><strong>{item.label}</strong><small>{item.note}</small></Link>
                  ))}
                   <Link className="mega-all" href={hrefFor("/products")} onClick={close}>View all 22 products →</Link>
                </div>
              </div>
            </div>
          </nav>

          <div className="header-actions">
            <LanguageSwitcher />
            <TrackedLink className="header-quote" href="/contact?intent=quotation" tracking={{ event: "quote_click", category: "header", label: "request_quote" }}>Request a Quote</TrackedLink>
            <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-navigation">
              <span /> <span />
              <span className="sr-only">Toggle navigation</span>
            </button>
          </div>
        </div>
        <div className="header-contact-strip" aria-label="Sales contact">
          <TrackedContactLink href={`mailto:${site.email}`} event="email_click" category="header_contact" label="email"><span aria-hidden="true">✉</span>{site.email}</TrackedContactLink>
          <TrackedContactLink href={whatsappLink} target="_blank" rel="noopener noreferrer" event="whatsapp_click" category="header_contact" label="whatsapp"><span aria-hidden="true">◉</span><strong>WhatsApp:</strong> {site.whatsapp}</TrackedContactLink>
        </div>
      </header>
    </>
  );
}
