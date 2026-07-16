import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, AlertCircle } from 'lucide-react';
import { auth, googleProvider, db } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import './Login.css';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // Helper to create user profile in Firestore if it doesn't exist
  const handleUserProfile = async (user) => {
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const userDocSnap = await getDoc(userDocRef);
      
      if (!userDocSnap.exists()) {
        await setDoc(userDocRef, {
          email: user.email,
          role: 'customer',
          createdAt: new Date().toISOString()
        });
        return 'customer';
      }
      return userDocSnap.data().role;
    } catch (error) {
      console.error("Firestore error in handleUserProfile:", error);
      // Fallback to customer so login succeeds even if Firestore fails
      return 'customer';
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      let userCredential;
      if (isRegistering) {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      }
      
      const role = await handleUserProfile(userCredential.user);
      
      if (role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat masuk.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      const role = await handleUserProfile(userCredential.user);
      
      if (role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Gagal masuk dengan Google.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-layout">
      {/* Left Side: Branding */}
      <div className="login-branding">
        <div className="login-branding-content animate-fade-in">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} />
            Kembali ke Beranda
          </Link>
          <div className="branding-text">
            <h2>APEX SOLE</h2>
            <p>Destinasi utama untuk perawatan dan restorasi sepatu mewah tingkat dunia.</p>
          </div>
          
          <div className="branding-testimonial">
            <p>"Merawat alas kaki adalah merawat fondasi dari setiap langkah besar."</p>
            <span>— Filosofi Kualitas</span>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="login-form-container">
        <div className="login-form-wrapper animate-fade-in delay-100">
          <div className="login-header">
            <h1>{isRegistering ? 'Buat Akun Baru' : 'Selamat Datang Kembali'}</h1>
            <p>
              {isRegistering 
                ? 'Daftar sekarang untuk melacak reparasi sepatu Anda.' 
                : 'Silakan masuk ke akun Anda untuk melacak reparasi sepatu Anda.'}
            </p>
          </div>

          {error && (
            <div className="error-alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form className="login-form" onSubmit={handleAuth}>
            <div className="form-group">
              <label htmlFor="email">Alamat Email</label>
              <div className="input-with-icon">
                <Mail size={18} className="input-icon" />
                <input 
                  type="email" 
                  id="email" 
                  placeholder="anda@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <div className="label-row">
                <label htmlFor="password">Kata Sandi</label>
                {!isRegistering && <a href="#" className="forgot-password">Lupa Kata Sandi?</a>}
              </div>
              <div className="input-with-icon">
                <Lock size={18} className="input-icon" />
                <input 
                  type="password" 
                  id="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <button type="submit" className="btn btn-accent login-btn" disabled={isLoading}>
              {isLoading ? 'Memproses...' : (isRegistering ? 'Daftar Sekarang' : 'Masuk ke Dasbor')}
            </button>
          </form>

          <div className="divider">
            <span>ATAU</span>
          </div>

          <button 
            type="button" 
            className="btn btn-outline google-btn" 
            onClick={handleGoogleSignIn}
            disabled={isLoading}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Lanjutkan dengan Google
          </button>

          <div className="login-footer">
            <p>
              {isRegistering ? 'Sudah memiliki akun?' : 'Belum memiliki akun?'} 
              <button 
                type="button"
                className="toggle-auth-btn" 
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setError('');
                }}
              >
                {isRegistering ? 'Masuk di sini' : 'Daftar Sekarang'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
