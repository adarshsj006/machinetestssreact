import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        
        <div className="product-rating">
          <span className="rating-star">⭐ {product.rating}</span>
          <span className="rating-count">({product.stock} in stock)</span>
        </div>
        
        <div className="product-price">
          <span className="price">${product.price}</span>
          <span className="discount">
            {product.discountPercentage > 0 && 
              `${product.discountPercentage}% off`
            }
          </span>
        </div>
        
        <div className="product-actions">
          <Link to={`/product/${product.id}`} className="view-product-btn">
            View Product
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;