
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div
        className="card-art"
        style={{ background: product.accent }}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={300}
          height={220}
          className="product-image"
          sizes="(max-width: 600px) 100vw, 300px"
        />
      </div>

      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}

export default ProductCard;
