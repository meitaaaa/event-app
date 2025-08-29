import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    education: '',
    password: '',
    password_confirmation: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [userId, setUserId] = useState(null);
  const [otpCode, setOtpCode] = useState('');
  
  const { register, verifyEmail } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.password_confirmation) {
      setError('Password tidak cocok');
      setLoading(false);
      return;
    }

    const result = await register(formData);
    
    if (result.success) {
      setSuccess(result.message);
      setUserId(result.user_id);
      setShowOtpForm(true);
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await verifyEmail(userId, otpCode);
    
    if (result.success) {
      setSuccess('Email berhasil diverifikasi! Silakan login.');
      setShowOtpForm(false);
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  if (showOtpForm) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-card glass-card">
            <h2 className="auth-title text-light">Verifikasi Email</h2>
            <p className="auth-subtitle text-gray">
              Masukkan kode OTP yang dikirim ke email Anda
            </p>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {success && (
              <div className="success-message">
                {success}
              </div>
            )}

            <form onSubmit={handleOtpSubmit} className="auth-form">
              <div className="form-group">
                <label className="form-label text-light">Kode OTP</label>
                <input
                  type="text"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="form-input"
                  placeholder="Masukkan 6 digit kode OTP"
                  maxLength="6"
                  required
                />
              </div>

              <button 
                type="submit" 
                className="btn-primary full-width"
                disabled={loading}
              >
                {loading ? 'Memverifikasi...' : 'VERIFIKASI'}
              </button>
            </form>

            <div className="auth-links">
              <p className="text-gray">
                Sudah punya akun? 
                <Link to="/login" className="auth-link"> Login di sini</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card glass-card">
          <h2 className="auth-title text-light">Daftar</h2>
          <p className="auth-subtitle text-gray">
            Buat akun baru di SMKN 4 BOGOR EVENT CENTER
          </p>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {success && (
            <div className="success-message">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label text-light">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Masukkan nama lengkap"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label text-light">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="Masukkan email"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label text-light">No. Telepon</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="08xxxxxxxxxx"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label text-light">Pendidikan</label>
                <select
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  className="form-input"
                  required
                >
                  <option value="">Pilih Pendidikan</option>
                  <option value="SMP">SMP</option>
                  <option value="SMA">SMA</option>
                  <option value="SMK">SMK</option>
                  <option value="D3">D3</option>
                  <option value="S1">S1</option>
                  <option value="S2">S2</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label text-light">Alamat</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-input"
                placeholder="Masukkan alamat lengkap"
                rows="3"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label text-light">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Minimal 8 karakter"
                  minLength="8"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label text-light">Konfirmasi Password</label>
                <input
                  type="password"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ulangi password"
                  minLength="8"
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary full-width"
              disabled={loading}
            >
              {loading ? 'Mendaftar...' : 'DAFTAR SEKARANG'}
            </button>
          </form>

          <div className="auth-links">
            <p className="text-gray">
              Sudah punya akun? 
              <Link to="/login" className="auth-link"> Login di sini</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
