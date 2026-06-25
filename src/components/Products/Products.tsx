import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBag, faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";
import { products } from "../../data/products";
import "./Products.css";

export function Products() {
  return (
    <section className="products-section">
      <div className="products-card">
        <div className="products-heading">
          <div className="products-icon">
            <FontAwesomeIcon icon={faShoppingBag} />
          </div>

          <div>
            <span className="section-eyebrow">Produkter</span>
            <h2>Varumärken i salongen.</h2>
            <p>
              Produktmärkena kan presenteras renare och mer premium utan att ta
              över hela sidan.
            </p>
          </div>
        </div>

        <div className="products-list">
          {products.map((product) => (
            <span key={product}>
              <FontAwesomeIcon icon={faWandMagicSparkles} />
              {product}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}