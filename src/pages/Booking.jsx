import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Package, Search, Image as ImageIcon, X } from 'lucide-react';
import { compressImageToBase64 } from '../utils/imageCompressor';
import './Booking.css';

const services = [
  {
    id: 'clean',
    title: 'Pembersihan Khas',
    desc: 'Deep cleaning premium untuk bahan halus (suede, nubuck).',
    price: 150000,
  },
  {
    id: 'restore',
    title: 'Restorasi Total',
    desc: 'Unyellowing sol, reglueing, dan perbaikan struktur.',
    price: 450000,
  },
  {
    id: 'custom',
    title: 'Kustom & Cat Ulang',
    desc: 'Cat ulang pabrik atau desain kustom eksklusif.',
    price: 350000,
  }
];

const Booking = () => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [shoeDetails, setShoeDetails] = useState({
    brand: '',
    model: '',
    condition: 'ringan',
    notes: '',
    shoeImageBase64: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      alert('Hanya file gambar yang diperbolehkan!');
      return;
    }

    try {
      setIsCompressing(true);
      // Create preview for fast rendering
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      
      // Compress for saving to database
      const base64 = await compressImageToBase64(file, 800, 0.7);
      setShoeDetails({...shoeDetails, shoeImageBase64: base64});
    } catch (err) {
      console.error(err);
      alert('Gagal memproses gambar');
    } finally {
      setIsCompressing(false);
    }
  };

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulasi pengiriman data
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Pesanan berhasil dibuat! Tim kami akan segera menghubungi Anda.');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="booking-layout">
      {/* Header */}
      <header className="booking-header">
        <div className="container booking-header-container">
          <Link to="/dashboard" className="back-link dark-text">
            <ArrowLeft size={20} />
            Kembali ke Dasbor
          </Link>
          <div className="navbar-logo">
            <Link to="/">APEX SOLE</Link>
          </div>
          <div style={{width: 150}}></div> {/* Spacer for flex centering */}
        </div>
      </header>

      {/* Main Content */}
      <main className="booking-main">
        <div className="container booking-container">
          
          {/* Progress Indicator */}
          <div className="booking-progress">
            <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
              <div className="step-circle">1</div>
              <span>Layanan</span>
            </div>
            <div className={`progress-line ${step >= 2 ? 'active' : ''}`}></div>
            <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
              <div className="step-circle">2</div>
              <span>Detail Sepatu</span>
            </div>
            <div className={`progress-line ${step >= 3 ? 'active' : ''}`}></div>
            <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
              <div className="step-circle">3</div>
              <span>Konfirmasi</span>
            </div>
          </div>

          <div className="booking-content">
            
            {/* STEP 1: SERVICE SELECTION */}
            {step === 1 && (
              <div className="step-content animate-fade-in">
                <div className="step-header">
                  <h2>Pilih Layanan</h2>
                  <p>Pilih jenis perawatan yang dibutuhkan untuk sepatu Anda.</p>
                </div>
                
                <div className="service-selection-grid">
                  {services.map((svc) => (
                    <div 
                      key={svc.id}
                      className={`service-select-card ${selectedService?.id === svc.id ? 'selected' : ''}`}
                      onClick={() => setSelectedService(svc)}
                    >
                      <div className="card-check">
                        {selectedService?.id === svc.id && <CheckCircle2 size={24} className="text-accent" />}
                      </div>
                      <h3>{svc.title}</h3>
                      <p>{svc.desc}</p>
                      <div className="service-price-tag">
                        Mulai Rp {svc.price.toLocaleString('id-ID')}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="step-actions">
                  <button 
                    className="btn btn-accent" 
                    disabled={!selectedService}
                    onClick={handleNext}
                  >
                    Lanjutkan <ArrowLeft size={20} style={{transform: 'rotate(180deg)'}} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: SHOE DETAILS */}
            {step === 2 && (
              <div className="step-content animate-fade-in">
                <div className="step-header">
                  <h2>Detail Sepatu</h2>
                  <p>Beritahu kami tentang sepatu yang akan diperbaiki.</p>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Merek Sepatu</label>
                    <input 
                      type="text" 
                      placeholder="Misal: Nike, Adidas, Balenciaga" 
                      value={shoeDetails.brand}
                      onChange={(e) => setShoeDetails({...shoeDetails, brand: e.target.value})}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Model & Warna</label>
                    <input 
                      type="text" 
                      placeholder="Misal: Air Jordan 1 'Chicago'" 
                      value={shoeDetails.model}
                      onChange={(e) => setShoeDetails({...shoeDetails, model: e.target.value})}
                    />
                  </div>

                  <div className="form-group">
                    <label>Tingkat Kerusakan Saat Ini</label>
                    <select 
                      value={shoeDetails.condition}
                      onChange={(e) => setShoeDetails({...shoeDetails, condition: e.target.value})}
                      className="form-select"
                    >
                      <option value="ringan">Ringan (Kotor biasa, butuh penyegaran)</option>
                      <option value="sedang">Sedang (Noda membandel, sol menguning)</option>
                      <option value="parah">Parah (Sol lepas, robek, warna pudar total)</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label>Catatan Tambahan (Opsional)</label>
                    <textarea 
                      placeholder="Ceritakan detail kerusakan atau permintaan khusus..."
                      rows="4"
                      value={shoeDetails.notes}
                      onChange={(e) => setShoeDetails({...shoeDetails, notes: e.target.value})}
                    ></textarea>
                  </div>

                  <div className="form-group full-width">
                    <label>Lampirkan Foto Kondisi Sepatu (Opsional)</label>
                    <div className="image-upload-area">
                      {imagePreview ? (
                        <div className="booking-image-preview">
                          <img src={imagePreview} alt="Sepatu yang akan direparasi" />
                          <button 
                            type="button" 
                            className="remove-img-btn"
                            onClick={() => {
                              setImagePreview(null);
                              setShoeDetails({...shoeDetails, shoeImageBase64: null});
                            }}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <label className="upload-placeholder">
                          <input 
                            type="file" 
                            accept="image/*" 
                            style={{ display: 'none' }} 
                            onChange={handleImageUpload}
                            disabled={isCompressing}
                          />
                          <div className="upload-icon-wrapper">
                            <ImageIcon size={32} />
                          </div>
                          <span className="upload-text">
                            {isCompressing ? 'Memproses gambar...' : 'Klik untuk mengunggah foto sepatu'}
                          </span>
                          <span className="upload-hint">Maksimal 1 foto (JPG/PNG)</span>
                        </label>
                      )}
                    </div>
                  </div>
                </div>

                <div className="step-actions split">
                  <button className="btn btn-outline" onClick={handlePrev}>
                    Kembali
                  </button>
                  <button 
                    className="btn btn-accent" 
                    disabled={!shoeDetails.brand || !shoeDetails.model}
                    onClick={handleNext}
                  >
                    Lanjutkan
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: CONFIRMATION */}
            {step === 3 && (
              <div className="step-content animate-fade-in">
                <div className="step-header">
                  <h2>Ringkasan Pesanan</h2>
                  <p>Harap periksa kembali detail pesanan Anda sebelum mengonfirmasi.</p>
                </div>

                <div className="summary-box">
                  <div className="summary-section">
                    <h3>Detail Layanan</h3>
                    <div className="summary-row">
                      <span>Layanan:</span>
                      <strong>{selectedService?.title}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Estimasi Biaya Dasar:</span>
                      <strong className="text-accent">Rp {selectedService?.price.toLocaleString('id-ID')}</strong>
                    </div>
                  </div>

                  <div className="summary-section">
                    <h3>Detail Sepatu</h3>
                    <div className="summary-row">
                      <span>Merek & Model:</span>
                      <strong>{shoeDetails.brand} - {shoeDetails.model}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Kondisi:</span>
                      <strong style={{textTransform: 'capitalize'}}>{shoeDetails.condition}</strong>
                    </div>
                    {shoeDetails.notes && (
                      <div className="summary-row flex-col">
                        <span>Catatan:</span>
                        <p className="summary-notes">{shoeDetails.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="info-alert">
                  <Package size={20} />
                  <span>
                    <strong>Informasi Pengiriman:</strong> Setelah Anda mengonfirmasi pesanan ini, Anda akan menerima email berisi label pengiriman dan alamat kurir penjemputan eksklusif kami.
                  </span>
                </div>

                <div className="step-actions split">
                  <button className="btn btn-outline" onClick={handlePrev} disabled={isSubmitting}>
                    Kembali
                  </button>
                  <button className="btn btn-accent" onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? 'Memproses Pesanan...' : 'Konfirmasi & Pesan Sekarang'}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default Booking;
