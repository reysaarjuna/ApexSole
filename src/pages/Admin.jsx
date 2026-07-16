import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  LogOut, 
  Menu,
  X,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  MessageSquare,
  ChevronRight
} from 'lucide-react';
import { db } from '../firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import ChatBox from '../components/ChatBox';
import './Admin.css';

const initialOrders = [
  {
    id: 'ORD-2026-001',
    customer: 'Bapak X',
    shoe: "Air Jordan 1 'Chicago'",
    service: 'Restorasi Total',
    status: 'sedang-dikerjakan',
    date: '18 Jul 2026'
  },
  {
    id: 'ORD-2026-002',
    customer: 'Andi S.',
    shoe: "Yeezy Boost 350 V2",
    service: 'Pembersihan Khas',
    status: 'selesai',
    date: '15 Jul 2026'
  },
  {
    id: 'ORD-2026-003',
    customer: 'Reza R.',
    shoe: "Nike SB Dunk Low",
    service: 'Pelindung Sol',
    status: 'menunggu',
    date: '20 Jul 2026'
  },
  {
    id: 'ORD-2026-004',
    customer: 'Dimas A.',
    shoe: "New Balance 990v5",
    service: 'Pembersihan Khas',
    status: 'menunggu',
    date: '21 Jul 2026'
  }
];

const statusOptions = [
  { value: 'menunggu', label: 'Menunggu Antrean' },
  { value: 'sedang-dikerjakan', label: 'Sedang Dikerjakan' },
  { value: 'selesai', label: 'Siap Diambil/Kirim' }
];

const Admin = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('pesanan'); // 'pesanan', 'pelanggan', 'laporan', 'pesan'
  const [customersList, setCustomersList] = useState([]);
  const [activeChatUser, setActiveChatUser] = useState(null);
  const [orders, setOrders] = useState(initialOrders);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'selesai': return <CheckCircle2 size={16} className="text-green" />;
      case 'sedang-dikerjakan': return <Clock size={16} className="text-yellow" />;
      default: return <AlertCircle size={16} className="text-gray" />;
    }
  };

  const filteredOrders = orders.filter(order => 
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.shoe.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fetchCustomers = async () => {
    try {
      const q = query(collection(db, 'users'), where('role', '==', 'customer'));
      const querySnapshot = await getDocs(q);
      const customers = [];
      querySnapshot.forEach((doc) => {
        customers.push({ id: doc.id, ...doc.data() });
      });
      setCustomersList(customers);
    } catch (err) {
      console.error("Gagal mengambil pelanggan:", err);
    }
  };

  const renderContent = () => {
    if (activeTab === 'pelanggan') {
      return (
        <div className="tab-content animate-fade-in">
          <header className="admin-header">
            <div>
              <h1 className="admin-title">Daftar Pelanggan</h1>
              <p className="admin-subtitle">Kelola data pelanggan yang telah menggunakan jasa Anda.</p>
            </div>
          </header>
          <div className="table-responsive" style={{backgroundColor: 'white'}}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Total Pesanan</th>
                  <th>Kontak</th>
                  <th>Status Loyalitas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-bold">Bapak X</td>
                  <td>12 Pesanan</td>
                  <td>bapakx@email.com</td>
                  <td className="text-gold font-bold">Member VIP</td>
                </tr>
                <tr>
                  <td className="font-bold">Andi S.</td>
                  <td>1 Pesanan</td>
                  <td>andi@email.com</td>
                  <td>Member Baru</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (activeTab === 'laporan') {
      return (
        <div className="tab-content animate-fade-in">
          <header className="admin-header">
            <div>
              <h1 className="admin-title">Laporan & Statistik</h1>
              <p className="admin-subtitle">Tinjauan performa bengkel Anda.</p>
            </div>
          </header>
          <div className="analytics-grid">
            <div className="analytics-card">
              <div className="analytics-card-title">Total Pendapatan (YTD)</div>
              <div className="analytics-card-value text-accent">Rp 128.500.000</div>
            </div>
            <div className="analytics-card">
              <div className="analytics-card-title">Rata-rata Waktu Pengerjaan</div>
              <div className="analytics-card-value">3.2 Hari</div>
            </div>
            <div className="analytics-card">
              <div className="analytics-card-title">Sepatu Terfavorit</div>
              <div className="analytics-card-value text-secondary" style={{fontSize: '1.25rem', marginTop: '0.5rem'}}>Air Jordan 1 (34%)</div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'pesan') {
      return (
        <div className="tab-content animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <header className="admin-header mb-4">
            <div>
              <h1 className="admin-title">Pesan Masuk</h1>
              <p className="admin-subtitle">Balas konsultasi pelanggan secara langsung.</p>
            </div>
          </header>
          
          <div className="admin-chat-layout">
            {/* Contact List */}
            <div className="admin-chat-sidebar">
              <div className="admin-chat-sidebar-header">Daftar Pelanggan</div>
              {customersList.length === 0 ? (
                <p style={{padding: '1rem', fontSize: '0.875rem', color: 'gray'}}>Belum ada pelanggan terdaftar.</p>
              ) : (
                customersList.map(cust => (
                  <div 
                    key={cust.id} 
                    className={`admin-chat-contact ${activeChatUser?.id === cust.id ? 'active' : ''}`}
                    onClick={() => setActiveChatUser(cust)}
                  >
                    <div className="contact-avatar">
                      {cust.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="contact-info">
                      <div className="contact-name">{cust.email}</div>
                      <div className="contact-role">Pelanggan</div>
                    </div>
                    <ChevronRight size={16} className="contact-arrow" />
                  </div>
                ))
              )}
            </div>

            {/* Chat Box */}
            <div className="admin-chat-main">
              {activeChatUser ? (
                <ChatBox 
                  chatId={activeChatUser.id} 
                  currentUserRole="admin" 
                  customerName={activeChatUser.email}
                />
              ) : (
                <div className="admin-chat-placeholder">
                  <MessageSquare size={48} style={{opacity: 0.2, marginBottom: '1rem'}} />
                  <p>Pilih pelanggan di samping untuk mulai membalas pesan.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      );
    }

    // Default 'pesanan'
    return (
      <div className="tab-content animate-fade-in">
        <header className="admin-header">
          <div>
            <h1 className="admin-title">Ruang Kendali Mitra</h1>
            <p className="admin-subtitle">Kelola pesanan pelanggan dan perbarui status pengerjaan secara real-time.</p>
          </div>
        </header>

        {/* Analytics Cards */}
        <div className="analytics-grid">
          <div className="analytics-card">
            <div className="analytics-card-title">Pendapatan Bulan Ini</div>
            <div className="analytics-card-value text-accent">Rp 4.500.000</div>
          </div>
          <div className="analytics-card">
            <div className="analytics-card-title">Pesanan Aktif</div>
            <div className="analytics-card-value">12</div>
          </div>
          <div className="analytics-card">
            <div className="analytics-card-title">Selesai Bulan Ini</div>
            <div className="analytics-card-value text-green">28</div>
          </div>
        </div>

        {/* Order Management Table */}
        <section className="admin-section">
          <div className="section-header-row">
            <h2>Daftar Pesanan Masuk</h2>
            <div className="search-box">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Cari pesanan atau pelanggan..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID Pesanan</th>
                  <th>Pelanggan</th>
                  <th>Sepatu</th>
                  <th>Layanan</th>
                  <th>Ubah Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="font-mono text-sm">{order.id}</td>
                      <td className="font-bold">{order.customer}</td>
                      <td>{order.shoe}</td>
                      <td>{order.service}</td>
                      <td>
                        <div className="status-action-wrapper">
                          <div className={`status-icon-badge status-${order.status}`}>
                            {getStatusIcon(order.status)}
                          </div>
                          <select 
                            className={`status-select bg-${order.status}`}
                            value={order.status}
                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          >
                            {statusOptions.map(opt => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-4">Tidak ada pesanan ditemukan.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="admin-layout">
      {/* Mobile Header */}
      <div className="admin-mobile-header d-md-none">
        <div className="navbar-logo">
          <Link to="/">APEX ADMIN</Link>
        </div>
        <button className="menu-toggle-btn" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header d-none d-md-flex">
          <div className="navbar-logo">
            <Link to="/">APEX ADMIN</Link>
          </div>
        </div>
        
        <button className="close-sidebar-btn d-md-none" onClick={toggleSidebar}>
          <X size={24} />
        </button>

        <nav className="sidebar-nav">
          <div className="nav-section">
            <span className="nav-section-title">Manajemen</span>
            <button className={`nav-item-btn ${activeTab === 'pesanan' ? 'active' : ''}`} onClick={() => {setActiveTab('pesanan'); setIsSidebarOpen(false);}}>
              <ShoppingBag size={20} />
              Daftar Pesanan
            </button>
            <button className={`nav-item-btn ${activeTab === 'pelanggan' ? 'active' : ''}`} onClick={() => {setActiveTab('pelanggan'); setIsSidebarOpen(false);}}>
              <Users size={20} />
              Pelanggan
            </button>
            <button className={`nav-item-btn ${activeTab === 'pesan' ? 'active' : ''}`} onClick={() => {
              setActiveTab('pesan'); 
              setIsSidebarOpen(false);
              fetchCustomers();
            }}>
              <MessageSquare size={20} />
              Pesan Masuk
            </button>
            <button className={`nav-item-btn ${activeTab === 'laporan' ? 'active' : ''}`} onClick={() => {setActiveTab('laporan'); setIsSidebarOpen(false);}}>
              <TrendingUp size={20} />
              Laporan
            </button>
          </div>

          <div className="nav-section">
            <Link to="/login" className="nav-item text-red mt-auto">
              <LogOut size={20} />
              Keluar Dasbor
            </Link>
          </div>
        </nav>
      </aside>

      {isSidebarOpen && (
        <div className="sidebar-overlay d-md-none" onClick={toggleSidebar}></div>
      )}

      {/* Main Content */}
      <main className="admin-main">
        {renderContent()}
      </main>
    </div>
  );
};

export default Admin;
