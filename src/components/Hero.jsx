import './Hero.css';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container text-center">
        <div className="hero-content animate-fade-in">
          <span className="hero-badge delay-100">Perawatan Premium untuk Kolektor Elit</span>
          <h1 className="hero-title delay-200">
            Hidupkan Kembali <span className="text-accent">Sneaker Kesayanganmu.</span><br />
            Tingkatkan Gayamu.
          </h1>
          <p className="hero-subtitle delay-300">
            Layanan restorasi, pembersihan, dan kustomisasi sepatu kelas dunia yang dirancang khusus untuk sneakerhead dan atlet profesional.
          </p>
          <div className="hero-actions justify-center delay-300">
            <button className="btn btn-accent">
              Eksplorasi Layanan <ArrowRight size={20} className="ml-2" />
            </button>
            <button className="btn btn-outline">Lihat Proses Kami</button>
          </div>
          
          <div className="hero-stats justify-center delay-300">
            <div className="stat-item">
              <span className="stat-value">5Rb+</span>
              <span className="stat-label">Pasang Direstorasi</span>
            </div>
            <div className="stat-item">
              <span className="stat-value text-red">99%</span>
              <span className="stat-label">Kepuasan Klien</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">12+</span>
              <span className="stat-label">Atlet Pro Dilayani</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
