import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Clock,
  CheckCircle2,
  AlertCircle,
  Package,
  MessageSquare
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ChatBox from '../components/ChatBox';
import './Dashboard.css';

const mockOrders = [
  {
    id: 'ORD-2026-001',
    shoe: "Air Jordan 1 'Chicago'",
    service: 'Restorasi Total',
    status: 'sedang-dikerjakan',
    statusText: 'Proses Pengecatan',
    date: '18 Jul 2026'
  },
  {
    id: 'ORD-2026-002',
    shoe: "Yeezy Boost 350 V2",
    service: 'Pembersihan Khas',
    status: 'selesai',
    statusText: 'Siap Diambil',
    date: '15 Jul 2026'
  },
  {
    id: 'ORD-2026-003',
    shoe: "Nike SB Dunk Low",
    service: 'Pelindung Sol',
    status: 'menunggu',
    statusText: 'Menunggu Antrean',
    date: '20 Jul 2026'
  }
];

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { currentUser } = useAuth();
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const [activeTab, setActiveTab] = useState('ringkasan'); // 'ringkasan', 'pesanan', 'pengaturan', 'pesan'

  const getStatusIcon = (status) => {
    switch(status) {
      case 'selesai': return <CheckCircle2 size={16} className="text-green" />;
      case 'sedang-dikerjakan': return <Clock size={16} className="text-yellow" />;
      default: return <AlertCircle size={16} className="text-gray" />;
    }
  };

  const renderContent = () => {
    if (activeTab === 'pengaturan') {
      return (
        <div className="tab-content animate-fade-in">
          <header className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Pengaturan Akun</h1>
              <p className="dashboard-subtitle">Kelola profil dan preferensi notifikasi Anda.</p>
            </div>
          </header>
          <div className="form-grid" style={{maxWidth: '600px', backgroundColor: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid var(--border-color)'}}>
            <div className="form-group">
              <label>Nama Lengkap</label>
              <input type="text" className="form-select" defaultValue="Kolektor" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="form-select" defaultValue="kolektor@example.com" disabled />
            </div>
            <div className="form-group full-width">
              <label>Alamat Pengiriman Default</label>
              <textarea rows="3" defaultValue="Jl. Sudirman No. 123, Jakarta Selatan"></textarea>
            </div>
            <button className="btn btn-accent mt-4">Simpan Perubahan</button>
          </div>
        </div>
      );
    }

    if (activeTab === 'pesanan') {
      return (
        <div className="tab-content animate-fade-in">
          <header className="dashboard-header">
            <div>
              <h1 className="dashboard-title">Semua Pesanan Saya</h1>
              <p className="dashboard-subtitle">Riwayat lengkap perawatan sepatu Anda.</p>
            </div>
            <Link to="/booking" className="btn btn-primary new-order-btn">
              + Pesan Perawatan Baru
            </Link>
          </header>
          {/* Reuse the table from summary */}
          <section className="dashboard-section">
            <div className="table-responsive">
              <table className="tracking-table">
                <thead>
                  <tr>
                    <th>ID Pesanan</th>
                    <th>Sepatu</th>
                    <th>Layanan</th>
                    <th>Status</th>
                    <th>Estimasi Selesai</th>
                  </tr>
                </thead>
                <tbody>
                  {mockOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="font-mono text-sm">{order.id}</td>
                      <td className="font-bold">{order.shoe}</td>
                      <td>{order.service}</td>
                      <td>
                        <span className={`status-badge status-${order.status}`}>
                          <div className="status-dot"></div>
                          {order.status === 'sedang-dikerjakan' ? 'Sedang Dikerjakan' : 'Selesai'}
                        </span>
                      </td>
                      <td className="text-sm">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      );
    }

    if (activeTab === 'pesan') {
      return (
        <div className="tab-content animate-fade-in" style={{ height: '100%' }}>
          <header className="dashboard-header mb-4">
            <div>
              <h1 className="dashboard-title">Konsultasi Langsung</h1>
              <p className="dashboard-subtitle">Kirimkan pesan dan foto sepatu Anda kepada tim ahli kami.</p>
            </div>
          </header>
          <ChatBox 
            chatId={currentUser?.uid} 
            currentUserRole="customer" 
            customerName={currentUser?.email}
          />
        </div>
      );
    }

    // Default 'ringkasan'
    return (
      <div className="tab-content animate-fade-in">
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Selamat Datang, Kolektor</h1>
            <p className="dashboard-subtitle">Berikut adalah ringkasan status perawatan koleksi Anda.</p>
          </div>
          <Link to="/booking" className="btn btn-primary new-order-btn">
            + Pesan Perawatan Baru
          </Link>
        </header>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-card-title">Total Direstorasi</div>
            <div className="stat-card-value text-accent">12</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-title">Sedang Dikerjakan</div>
            <div className="stat-card-value">2</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-title">Poin Apex</div>
            <div className="stat-card-value text-gold">2.450</div>
          </div>
        </div>

        {/* Tracking Table */}
        <section className="dashboard-section">
          <div className="section-header-row">
            <h2>Pelacakan Aktif</h2>
            <button className="text-link" onClick={() => setActiveTab('pesanan')}>Lihat Semua</button>
          </div>
          
          <div className="table-responsive">
            <table className="tracking-table">
              <thead>
                <tr>
                  <th>ID Pesanan</th>
                  <th>Sepatu</th>
                  <th>Layanan</th>
                  <th>Status</th>
                  <th>Estimasi Selesai</th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.slice(0,2).map((order) => (
                  <tr key={order.id}>
                    <td className="font-mono text-sm">{order.id}</td>
                    <td className="font-bold">{order.shoe}</td>
                    <td>{order.service}</td>
                    <td>
                      <span className={`status-badge status-${order.status}`}>
                        <div className="status-dot"></div>
                        {order.status === 'sedang-dikerjakan' ? 'Sedang Dikerjakan' : 'Selesai'}
                      </span>
                    </td>
                    <td className="text-sm">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="dashboard-layout">
      {/* Mobile Header */}
      <div className="dashboard-mobile-header d-md-none">
        <div className="navbar-logo">
          <Link to="/">APEX SOLE</Link>
        </div>
        <button className="menu-toggle-btn" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`dashboard-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header d-none d-md-flex">
          <div className="navbar-logo">
            <Link to="/">APEX SOLE</Link>
          </div>
        </div>
        
        <button className="close-sidebar-btn d-md-none" onClick={toggleSidebar}>
          <X size={24} />
        </button>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <span className="nav-section-title">Menu Utama</span>
            <button className={`nav-item-btn ${activeTab === 'ringkasan' ? 'active' : ''}`} onClick={() => {setActiveTab('ringkasan'); setIsSidebarOpen(false);}}>
              <LayoutDashboard size={20} />
              Ringkasan
            </button>
            <button className={`nav-item-btn ${activeTab === 'pesanan' ? 'active' : ''}`} onClick={() => {setActiveTab('pesanan'); setIsSidebarOpen(false);}}>
              <Package size={20} />
              Pesanan Saya
            </button>
            <button className={`nav-item-btn ${activeTab === 'pesan' ? 'active' : ''}`} onClick={() => {setActiveTab('pesan'); setIsSidebarOpen(false);}}>
              <MessageSquare size={20} />
              Konsultasi Chat
            </button>
            <button className={`nav-item-btn ${activeTab === 'pengaturan' ? 'active' : ''}`} onClick={() => {setActiveTab('pengaturan'); setIsSidebarOpen(false);}}>
              <Settings size={20} />
              Pengaturan Akun
            </button>
          </div>

          <div className="nav-section">
            <Link to="/login" className="nav-item text-red mt-auto">
              <LogOut size={20} />
              Keluar
            </Link>
          </div>
        </nav>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div className="sidebar-overlay d-md-none" onClick={toggleSidebar}></div>
      )}

      {/* Main Content */}
      <main className="dashboard-main">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;
