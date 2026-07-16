import { Truck, Droplets, PackageCheck } from 'lucide-react';
import './Process.css';

const Process = () => {
  return (
    <section id="process" className="process-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Cara Kerja</span>
          <h2 className="section-title">3 Langkah Mudah</h2>
          <p className="section-desc text-center">
            Pengalaman premium tanpa kerumitan. Kami menangani semuanya dari pintu ke pintu.
          </p>
        </div>

        <div className="process-grid">
          {/* Step 1 */}
          <div className="process-card">
            <div className="process-number">01</div>
            <div className="process-icon">
              <Truck size={32} />
            </div>
            <h3>Penjemputan Eksklusif</h3>
            <p>Pesan layanan, dan kurir khusus kami akan menjemput sepatu Anda dengan aman dari rumah Anda.</p>
          </div>

          {/* Step 2 */}
          <div className="process-card">
            <div className="process-number">02</div>
            <div className="process-icon">
              <Droplets size={32} />
            </div>
            <h3>Perawatan & Restorasi</h3>
            <p>Seniman dan teknisi kami merawat sepatu Anda menggunakan solusi premium dan teknik presisi tinggi.</p>
          </div>

          {/* Step 3 */}
          <div className="process-card">
            <div className="process-number">03</div>
            <div className="process-icon">
              <PackageCheck size={32} />
            </div>
            <h3>Pengiriman Kembali</h3>
            <p>Sepatu Anda dikembalikan dalam kondisi prima, dikemas dalam kotak pelindung eksklusif Apex Sole.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
