import React from "react";
// import "../style/Product.css";
import { Link } from "react-router-dom";
function ProductsGrid({ items }) {
  return (
    <div className="products-container">
      <h1 className="products-title">🛍️ Our Products</h1>

      <div className="products-grid">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="product-card animate-item"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <Link to={`/products/${item.id}`} className="product-link">
              <img src={item.imageUrl} alt={item.name} className="product-img" />
              <h3>{item.name}</h3>
            </Link>
            {item.quantity > 0 ? (
              <button className="add-to-cart">Add to Cart</button>
            ) : (
              <span className="out-of-stock">Out of Stock</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductsGrid;
