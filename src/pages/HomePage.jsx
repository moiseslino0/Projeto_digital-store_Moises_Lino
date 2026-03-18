import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { GiConverseShoe, GiRunningShoe, GiSlippers, GiTShirt } from 'react-icons/gi';
import { BsHeadphones } from 'react-icons/bs';
import ProductCard from '../components/ProductCard';
import products from '../data/products';
import './HomePage.css';

function HomePage() {
  const featuredProducts = products.filter(p => p.isFeatured).slice(0, 8);
  const hotOffers = products.filter(p => p.isOnSale).slice(0, 3);

  return (
    <div className="home-page animate-fadeIn">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-slideUp">
            <span className="hero-badge">Coleção Inverno 2026</span>
            <h1 className="hero-title">A Nova Era do <span className="text-highlight">Streetwear</span></h1>
            <p className="hero-subtitle">
              Sinta a tecnologia e o design dos modelos mais exclusivos do mundo. Performance sem limites para quem não aceita o básico.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary btn-lg">Explorar Drop</Link>
              <button className="btn btn-secondary btn-lg">Saber Mais</button>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="hero-glow"></div>
            <img src="/images/sneaker-1.png" alt="Sneaker Hub Premium" className="hero-image" />
          </div>
        </div>
      </section>

      {/* Categories by Icon - MOVED UP */}
      <section className="category-icons section">
        <div className="container">
          <h2 className="section-title">Categorias Premium</h2>
          <div className="icons-grid">
            <div className="icon-item">
              <div className="icon-circle"><GiTShirt /></div>
              <span>Apparel</span>
            </div>
            <div className="icon-item">
              <div className="icon-circle"><GiConverseShoe /></div>
              <span>Sneakers</span>
            </div>
            <div className="icon-item">
              <div className="icon-circle"><GiRunningShoe /></div>
              <span>Sport</span>
            </div>
            <div className="icon-item">
              <div className="icon-circle"><BsHeadphones /></div>
              <span>Acessórios</span>
            </div>
          </div>
        </div>
      </section>

      {/* Specialty Collections */}
      <section className="featured-collections container section">
        <div className="section-header">
          <h2 className="section-title">Drops Exclusivos</h2>
          <Link to="/products" className="view-all">Ver tudo <FiArrowRight /></Link>
        </div>
        <div className="collection-grid">
          <div className="coll-card">
            <div className="coll-tag">Até 30% OFF</div>
            <h3>Pure Boost Series</h3>
            <Link to="/products" className="btn btn-secondary btn-sm">Resgatar</Link>
            <img src="/images/sneaker-5.png" alt="Boost" />
          </div>
          <div className="coll-card">
            <div className="coll-tag">Novo</div>
            <h3>Air Max Legacy</h3>
            <Link to="/products" className="btn btn-secondary btn-sm">Resgatar</Link>
            <img src="/images/sneaker-3.png" alt="Air Max" />
          </div>
        </div>
      </section>

      {/* Featured Products List */}
      <section className="featured-products container section">
        <div className="section-header">
          <h2 className="section-title">Nossos Destaques</h2>
          <Link to="/products" className="view-all">
            Ver todos <FiArrowRight />
          </Link>
        </div>
        
        <div className="products-grid">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
