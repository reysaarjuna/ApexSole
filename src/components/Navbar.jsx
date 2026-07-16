import './Navbar.css';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">APEX SOLE</Link>
        </div>
        
        <ul className="navbar-menu">
          <li><a href="#services">Layanan</a></li>
          <li><a href="#process">Proses</a></li>
          <li><a href="#about">Tentang Kami</a></li>
          <li><a href="#contact">Kontak</a></li>
        </ul>
        
        <div className="navbar-actions">
          <button className="action-btn" aria-label="Search">
            <Search size={20} />
          </button>
          <button className="action-btn" aria-label="Cart">
            <ShoppingBag size={20} />
          </button>
          <button className="navbar-menu-btn d-md-none" aria-label="Menu">
            <Menu size={24} />
          </button>
          <Link to="/login" className="btn btn-primary book-btn">Masuk / Daftar</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
