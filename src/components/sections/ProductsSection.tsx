import { Link } from "react-router-dom";
import { products } from "@/data/data";
import { getProductScreenshots } from "@/utils/screenshots";

const FEATURED_COUNT = 6;

export const ProductsSection = () => {
  const featured = products
    .map((product) => ({ product, shot: getProductScreenshots(product.slug)[0] }))
    .filter((entry) => Boolean(entry.shot))
    .slice(0, FEATURED_COUNT);

  return (
    <section id="products" className="ip-section ip-section--mist">
      <div className="ip-container">
        <header className="ip-section-head">
          <h2 className="ip-h2">Platforms you can deploy in weeks</h2>
          <p>
            Production-ready enterprise products with live demos. Start from a
            working system and tailor it to how your team operates.
          </p>
        </header>

        <div className="ip-products">
          {featured.map(({ product, shot }) => (
            <Link key={product.slug} to={`/products/${product.slug}`} className="ip-product">
              <span className="ip-product-shot">
                <img src={shot} alt={`${product.name} screenshot`} loading="lazy" decoding="async" />
              </span>
              <h3>{product.name}</h3>
              <p>{product.tagline}</p>
            </Link>
          ))}
        </div>

        <p className="ip-section-foot">
          <Link to="/products" className="ip-link">
            Browse all {products.length} products
          </Link>
        </p>
      </div>
    </section>
  );
};
