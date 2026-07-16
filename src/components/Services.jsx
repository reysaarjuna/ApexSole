import './Services.css';
import { Sparkles, Wrench, Palette } from 'lucide-react';

const services = [
  {
    icon: <Sparkles size={32} />,
    title: 'Pembersihan Khas (Signature Clean)',
    desc: 'Pembersihan mendalam menggunakan formula premium. Aman untuk suede, nubuck, kulit premium, dan mesh halus.',
    price: 'Mulai Rp 150.000'
  },
  {
    icon: <Wrench size={32} />,
    title: 'Restorasi Total',
    desc: 'Penghilangan warna kuning pada sol, pengeleman ulang, perbaikan struktural, dan pengurangan lipatan untuk menghidupkan kembali sepatu kesayanganmu.',
    price: 'Mulai Rp 450.000'
  },
  {
    icon: <Palette size={32} />,
    title: 'Kustom & Cat Ulang',
    desc: 'Pewarnaan khusus (bespoke), perbaikan goresan, dan cat ulang standar pabrik oleh seniman sepatu kami.',
    price: 'Mulai Rp 350.000'
  }
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Keahlian Kami</span>
          <h2 className="section-title">Layanan Premium</h2>
          <p className="section-desc text-center">
            Pengerjaan yang sangat teliti dan perawatan khusus untuk koleksi sepatu paling eksklusif di dunia.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <div className="service-footer">
                <span className="service-price">{service.price}</span>
                <button className="btn-link">Pesan Sekarang</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
