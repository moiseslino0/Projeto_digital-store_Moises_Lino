import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiStar } from 'react-icons/fi';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './ProductViewPage.css';

function ProductViewPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(0);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id));
    setProduct(foundProduct);
    if (foundProduct) {
      setSelectedSize(foundProduct.sizes[0]);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="container section center">
        <h2>Produto não encontrado</h2>
        <Link to="/products" className="btn btn-primary mt-xl">Voltar para a loja</Link>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="product-view container animate-fadeIn">
      {/* Breadcrumbs */}
      <div className="breadcrumbs" style={{ margin: '20px 0', fontSize: '14px', color: 'var(--dark-3)' }}>
        Home / Produtos / {product.category} / <strong>{product.name}</strong>
      </div>

      <div className="product-details-container">
        {/* Gallery */}
        <div className="product-gallery">
          <div className="main-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-thumbnails">
            <div className={`thumb active`}><img src={product.image} alt="Thumb" /></div>
            <div className={`thumb`}><img src={product.image} alt="Thumb" /></div>
            <div className={`thumb`}><img src={product.image} alt="Thumb" /></div>
            <div className={`thumb`}><img src={product.image} alt="Thumb" /></div>
          </div>
        </div>

        {/* Info Area */}
        <div className="product-info-column">
          <div className="product-header-view">
            <h1>{product.name}</h1>
            <div className="product-meta">
              <span className="product-rating-box">
                {product.rating} <FiStar />
              </span>
              <span className="product-reviews">({product.reviews} avaliações)</span>
            </div>
          </div>

          <div className="product-pricing-view">
            {product.priceDiscount ? (
              <>
                <span className="current-price">R$ {product.priceDiscount.toFixed(2)}</span>
                <span className="original-price">R$ {product.price.toFixed(2)}</span>
              </>
            ) : (
              <span className="current-price">R$ {product.price.toFixed(2)}</span>
            )}
          </div>

          <div className="product-desc">
            <h5>Descrição do produto</h5>
            <p>{product.description}</p>
          </div>

          <div className="select-group">
            <h5>Tamanho</h5>
            <div className="size-options">
              {product.sizes.map(size => (
                <button 
                  key={size}
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="select-group">
            <h5>Cor</h5>
            <div className="color-options">
              {['#6F00FF', '#FF0000', '#000000', '#FFFFFF'].map((color, index) => (
                <div 
                  key={index}
                  className={`color-circle ${selectedColor === index ? 'active' : ''}`}
                  style={{ backgroundColor: color, border: color === '#FFFFFF' ? '1px solid #ddd' : 'none' }}
                  onClick={() => setSelectedColor(index)}
                />
              ))}
            </div>
          </div>

          <div className="product-view-actions">
            <button className="btn btn-primary btn-add-cart btn-lg">
              Comprar Agora
            </button>
          </div>
        </div>
      </div>

      {/* Related Section */}
      <section className="related-products section">
        <div className="section-header">
          <h2 className="section-title">Produtos Relacionados</h2>
          <Link to="/products" className="view-all">Ver todos</Link>
        </div>
        <div className="products-grid">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductViewPage;
