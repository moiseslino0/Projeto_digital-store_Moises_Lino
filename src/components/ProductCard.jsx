import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import './ProductCard.css';

function ProductCard({ product }) {
  const { id, name, category, price, priceDiscount, image, isOnSale } = product;

  return (
    <Link to={`/products/${id}`} className="product-card animate-fadeIn">
      {isOnSale && <div className="product-badge">30% OFF</div>}
      
      <div className="product-image-container">
        <img src={image} alt={name} loading="lazy" />
      </div>

      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-name">{name}</h3>
        
        <div className="product-price-container">
          {priceDiscount ? (
            <>
              <span className="product-price-old">R$ {price.toFixed(2)}</span>
              <span className="product-price-new discount">R$ {priceDiscount.toFixed(2)}</span>
            </>
          ) : (
            <span className="product-price-new">R$ {price.toFixed(2)}</span>
          )}
        </div>
      </div>

      <div className="product-actions">
        <button className="btn-buy" onClick={(e) => {
          e.preventDefault();
          // Logic for add to cart
        }}>
          <FiShoppingCart /> Comprar
        </button>
      </div>
    </Link>
  );
}

export default ProductCard;
