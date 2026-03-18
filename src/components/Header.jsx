import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiShoppingCart, FiUser, FiHeart, FiMenu, FiZap } from 'react-icons/fi';
import './Header.css';

function Header() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="header">
      {/* Top Bar */}
      <div className="header-top">
        <div className="container">
          <div className="header-top-links">
            <a href="#">FRETE GRÁTIS EM TODA A LOJA</a>
            <a href="#">EDIÇÕES LIMITADAS DISPONÍVEIS</a>
          </div>
          <div className="header-top-links">
            <a href="#">Suporte Premium</a>
            <a href="#">Vantagens Club</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="header-main">
        <div className="container">
          <Link to="/" className="header-logo">
            <FiZap className="header-logo-icon" />
            Sneaker Hub
          </Link>

          <div className="header-search">
            <input
              type="text"
              placeholder="Buscar modelos exclusivos..."
              aria-label="Buscar modelos exclusivos"
            />
            <button className="header-search-btn" aria-label="Buscar">
              <FiSearch />
            </button>
          </div>

          <div className="header-actions">
            <button className="header-action-btn" aria-label="Minha conta">
              <FiUser />
              <span>Conta</span>
            </button>
            <button className="header-action-btn" aria-label="Favoritos">
              <FiHeart />
              <span>Favoritos</span>
            </button>
            <button className="header-action-btn" aria-label="Carrinho">
              <FiShoppingCart />
              <span>Carrinho</span>
              <div className="header-cart-badge">3</div>
            </button>
          </div>

          <button className="header-mobile-toggle" aria-label="Menu">
            <FiMenu />
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="header-nav">
        <div className="container">
          <div className="header-nav-links">
            <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
            <Link to="/products" className={isActive('/products') ? 'active' : ''}>Produtos</Link>
            <a href="#">Categorias</a>
            <a href="#">Meus Pedidos</a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
