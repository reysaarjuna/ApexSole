import { ShieldCheck, Target, Heart } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          
          {/* Text Content */}
          <div className="about-content">
            <span className="section-subtitle">Tentang Kami</span>
            <h2 className="section-title">Oleh Kolektor. Untuk Kolektor.</h2>
            <p className="about-desc">
              Apex Sole lahir dari obsesi sekumpulan kolektor garis keras dan seniman sepatu yang frustrasi dengan standar perawatan di pasaran. Kami tidak hanya mencuci; kami merestorasi sejarah dan kebanggaan yang ada di setiap pasang *sneaker*.
            </p>
            <p className="about-desc">
              Dengan pemahaman mendalam tentang material eksotik, dari *premium suede* hingga rajutan *flyknit* langka, tangan-tangan seniman kami memperlakukan setiap sepatu layaknya karya seni bernilai tinggi.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <ShieldCheck className="feature-icon" size={24} />
                <div>
                  <h4>Keamanan Terjamin</h4>
                  <p>Asuransi penuh untuk setiap sepatu yang masuk ke fasilitas kami.</p>
                </div>
              </div>
              <div className="feature-item">
                <Target className="feature-icon" size={24} />
                <div>
                  <h4>Presisi Tingkat Tinggi</h4>
                  <p>Cat ulang standar pabrik dengan *color-matching* sempurna.</p>
                </div>
              </div>
              <div className="feature-item">
                <Heart className="feature-icon" size={24} />
                <div>
                  <h4>Dedikasi Penuh</h4>
                  <p>Pengerjaan manual tanpa mesin cuci kasar, aman untuk material rentan.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual/Image Area (Simulated) */}
          <div className="about-visual">
            <div className="visual-card main-card">
              <div className="visual-overlay">
                <h3>Dedikasi Seniman</h3>
                <p>+10.000 Jam Pengalaman</p>
              </div>
            </div>
            <div className="visual-card accent-card">
              <div className="visual-overlay">
                <h3>Material Terbaik</h3>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
