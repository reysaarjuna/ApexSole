import './Footer.css';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-logo">APEX SOLE</h3>
            <p className="footer-desc">
              Destinasi utama untuk perawatan dan restorasi sepatu mewah. Dipercaya oleh para kolektor di seluruh dunia.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Twitter">TW</a>
              <a href="#" aria-label="Mail"><Mail size={20} /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Layanan</h4>
            <ul>
              <li><a href="#">Pembersihan Khas</a></li>
              <li><a href="#">Restorasi Total</a></li>
              <li><a href="#">Cat Kustom</a></li>
              <li><a href="#">Pelindung Sol</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Perusahaan</h4>
            <ul>
              <li><a href="#">Tentang Kami</a></li>
              <li><a href="#">Proses Kami</a></li>
              <li><a href="#">Tanya Jawab</a></li>
              <li><a href="#">Syarat & Ketentuan</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-title">Kontak</h4>
            <ul className="contact-info">
              <li>
                <MapPin size={16} className="text-accent" />
                <span>Jl. Sudirman No. 123, Jakarta 10001</span>
              </li>
              <li>
                <Phone size={16} className="text-accent" />
                <span>+62 811 1234 5678</span>
              </li>
              <li>
                <Mail size={16} className="text-accent" />
                <span>halo@apexsole.id</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Apex Sole. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
