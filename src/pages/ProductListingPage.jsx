import React, { useState, useEffect } from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './ProductListingPage.css';

function ProductListingPage() {
  const [sortedProducts, setSortedProducts] = useState([...products]);
  const [sortOrder, setSortOrder] = useState('relevant');

  useEffect(() => {
    let result = [...products];
    if (sortOrder === 'price-low') {
      result.sort((a, b) => (a.priceDiscount || a.price) - (b.priceDiscount || b.price));
    } else if (sortOrder === 'price-high') {
      result.sort((a, b) => (b.priceDiscount || b.price) - (a.priceDiscount || a.price));
    } else if (sortOrder === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }
    setSortedProducts(result);
  }, [sortOrder]);

  return (
    <div className="product-listing container animate-fadeIn">
      <div className="listing-content">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <h3>Filtrar por</h3>
          
          <div className="filter-group">
            <h4>Marca</h4>
            <div className="filter-options">
              <label className="filter-checkbox">
                <input type="checkbox" /> Adidas
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" /> Nike
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" /> Puma
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" /> K-Swiss
              </label>
            </div>
          </div>

          <div className="filter-group">
            <h4>Categoria</h4>
            <div className="filter-options">
              <label className="filter-checkbox">
                <input type="checkbox" /> Casual
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" /> Esporte e Lazer
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" /> Corrida
              </label>
            </div>
          </div>

          <div className="filter-group">
            <h4>Gênero</h4>
            <div className="filter-options">
              <label className="filter-checkbox">
                <input type="checkbox" /> Masculino
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" /> Feminino
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" /> Unissex
              </label>
            </div>
          </div>

          <div className="filter-group">
            <h4>Estado</h4>
            <div className="filter-options">
              <label className="filter-checkbox">
                <input type="radio" name="state" /> Novo
              </label>
              <label className="filter-checkbox">
                <input type="radio" name="state" /> Usado
              </label>
            </div>
          </div>
        </aside>

        {/* Main Products Area */}
        <main className="listing-main">
          <header className="listing-header">
            <span className="listing-count">
              Resultados para <strong>"Tênis"</strong> - {sortedProducts.length} produtos
            </span>
            <div className="listing-sort">
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="relevant">Ordenar por: Mais relevantes</option>
                <option value="price-low">Menor preço</option>
                <option value="price-high">Maior preço</option>
                <option value="rating">Melhor avaliação</option>
              </select>
            </div>
          </header>

          <div className="products-grid">
            {sortedProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default ProductListingPage;
