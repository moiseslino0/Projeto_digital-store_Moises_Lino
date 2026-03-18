import { Link } from 'react-router-dom';
import { BsInstagram, BsFacebook, BsTwitterX, BsYoutube } from 'react-icons/bs';
import { FiZap } from 'react-icons/fi';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="header-logo">
              <FiZap className="header-logo-icon" />
              Sneaker Hub
            </Link>
            <p>
              A elite do streetwear e performance. 
              Modelos exclusivos, edições limitadas e o suporte que você merece.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Instagram"><BsInstagram /></a>
              <a href="#" aria-label="Facebook"><BsFacebook /></a>
              <a href="#" aria-label="Twitter"><BsTwitterX /></a>
              <a href="#" aria-label="YouTube"><BsYoutube /></a>
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h4>Informação</h4>
            <ul>
              <li><a href="#">Sobre nós</a></li>
              <li><a href="#">Política de Privacidade</a></li>
              <li><a href="#">Termos de Uso</a></li>
              <li><a href="#">Trocas e Devoluções</a></li>
              <li><a href="#">Frete e Entrega</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categorias</h4>
            <ul>
              <li><Link to="/products">Tênis Esportivos</Link></li>
              <li><Link to="/products">Tênis Casuais</Link></li>
              <li><Link to="/products">Lançamentos</Link></li>
              <li><Link to="/products">Ofertas</Link></li>
              <li><Link to="/products">Feminino</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col footer-newsletter">
            <h4>Newsletter</h4>
            <p>Receba as melhores ofertas e novidades diretamente no seu e-mail.</p>
            <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Seu melhor e-mail" />
              <button type="submit">Inscrever</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Sneaker Hub. Todos os direitos reservados. Projeto Final - **Moisés da Silva Arruda Lino** - Fullstack Geração Tech</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
