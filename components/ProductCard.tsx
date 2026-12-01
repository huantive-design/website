import Image from "next/image";
import Link from "next/link";
import { TrackedLink } from "@/components/TrackedLink";
import type { Product } from "@/lib/products";

export function ProductCard({ product, index = 0, productHrefPrefix = "/products" }: { product: Product; index?: number; productHrefPrefix?: string }) {
  const productHref = `${productHrefPrefix}/${product.slug}`;
  return (
    <article className="product-card">
      <Link href={productHref} className={`product-visual visual-${index % 3}`} aria-label={`View ${product.name}`}>
        <Image src={product.images[0]} alt={`${product.name} for OEM and wholesale programs`} fill sizes="(max-width: 640px) 50vw, (max-width: 980px) 50vw, 33vw" />
        <span className="visual-label">Actual product image</span>
      </Link>
      <div className="product-copy">
        <p className="card-kicker">{product.category} · B2B Manufacturer</p>
         <h3><Link href={productHref}>{product.name}</Link></h3>
        <p>{product.summary}</p>
        {product.specs ? (
          <dl className="card-specs">
            <div><dt>Model</dt><dd>{product.specs.model}</dd></div>
            {product.specs.battery ? <div><dt>Battery</dt><dd>{product.specs.battery}</dd></div> : null}
            {product.specs.power ? <div><dt>Power</dt><dd>{product.specs.power}</dd></div> : null}
            {product.specs.cartonSize ? <div><dt>Carton</dt><dd>{product.specs.cartonSize}</dd></div> : null}
          </dl>
        ) : product.procurementNotes?.[0] ? <p className="card-proof">{product.procurementNotes[0]}</p> : null}
        <div className="tag-list">{product.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
         <div className="card-actions"><Link href={productHref}>View details</Link><TrackedLink href={`/contact?intent=sample&product=${product.slug}`} tracking={{ event: "quote_click", category: "product_card", label: `${product.slug}:sample_moq` }}>Ask sample &amp; MOQ →</TrackedLink></div>
      </div>
    </article>
  );
}
