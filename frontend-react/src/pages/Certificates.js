import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Certificates.css';

const Certificates = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [myCertificates, setMyCertificates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('search');
  const { user } = useAuth();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const response = await axios.get('/certificates/search', {
        params: { q: searchQuery }
      });
      setSearchResults(response.data || []);
    } catch (error) {
      console.error('Error searching certificates:', error);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyCertificates = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const response = await axios.get('/me/certificates');
      setMyCertificates(response.data || []);
    } catch (error) {
      console.error('Error fetching my certificates:', error);
      setMyCertificates([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (certificateId) => {
    try {
      const response = await axios.get(`/certificates/${certificateId}/download`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `certificate-${certificateId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('Gagal mengunduh sertifikat');
    }
  };

  React.useEffect(() => {
    if (activeTab === 'my' && user) {
      fetchMyCertificates();
    }
  }, [activeTab, user]);

  return (
    <div className="certificates-page">
      <div className="certificates-header gradient-bg">
        <div className="container">
          <h1 className="page-title text-light">SERTIFIKAT</h1>
          <p className="page-subtitle text-gray">
            Cari dan unduh sertifikat kegiatan SMKN 4 BOGOR
          </p>
        </div>
      </div>

      <div className="certificates-content">
        <div className="container">
          {/* Tab Navigation */}
          <div className="tab-navigation">
            <button
              className={`tab-btn ${activeTab === 'search' ? 'active' : ''}`}
              onClick={() => setActiveTab('search')}
            >
              🔍 CARI SERTIFIKAT
            </button>
            {user && (
              <button
                className={`tab-btn ${activeTab === 'my' ? 'active' : ''}`}
                onClick={() => setActiveTab('my')}
              >
                📜 SERTIFIKAT SAYA
              </button>
            )}
          </div>

          {/* Search Tab */}
          {activeTab === 'search' && (
            <div className="search-section">
              <div className="search-card glass-card">
                <h2 className="section-title text-light">Cari Sertifikat</h2>
                <p className="section-subtitle text-gray">
                  Masukkan nama atau email untuk mencari sertifikat
                </p>

                <form onSubmit={handleSearch} className="search-form">
                  <div className="search-input-group">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Masukkan nama atau email..."
                      className="search-input"
                      required
                    />
                    <button type="submit" className="search-btn" disabled={loading}>
                      {loading ? '⏳' : '🔍'} CARI
                    </button>
                  </div>
                </form>

                {searchResults.length > 0 && (
                  <div className="search-results">
                    <h3 className="results-title text-light">
                      Hasil Pencarian ({searchResults.length})
                    </h3>
                    <div className="certificates-grid">
                      {searchResults.map((cert) => (
                        <div key={cert.id} className="certificate-card">
                          <div className="cert-header">
                            <h4 className="cert-title text-light">{cert.event_title}</h4>
                            <span className="cert-status">✅ Tersedia</span>
                          </div>
                          <div className="cert-details">
                            <p className="cert-participant text-gray">
                              👤 {cert.participant_name}
                            </p>
                            <p className="cert-date text-gray">
                              📅 {new Date(cert.issued_at).toLocaleDateString('id-ID')}
                            </p>
                          </div>
                          <button
                            onClick={() => handleDownload(cert.id)}
                            className="btn-primary"
                          >
                            📥 UNDUH PDF
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {searchResults.length === 0 && searchQuery && !loading && (
                  <div className="no-results">
                    <h3 className="text-light">Tidak ada sertifikat ditemukan</h3>
                    <p className="text-gray">
                      Pastikan nama atau email yang dimasukkan benar
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* My Certificates Tab */}
          {activeTab === 'my' && user && (
            <div className="my-certificates-section">
              <div className="my-certs-card glass-card">
                <h2 className="section-title text-light">Sertifikat Saya</h2>
                <p className="section-subtitle text-gray">
                  Koleksi sertifikat dari kegiatan yang telah Anda ikuti
                </p>

                {loading ? (
                  <div className="loading">
                    <div className="spinner"></div>
                    <p className="text-light">Memuat sertifikat...</p>
                  </div>
                ) : myCertificates.length > 0 ? (
                  <div className="certificates-grid">
                    {myCertificates.map((cert) => (
                      <div key={cert.id} className="certificate-card">
                        <div className="cert-header">
                          <h4 className="cert-title text-light">{cert.event_title}</h4>
                          <span className="cert-status">✅ Diterbitkan</span>
                        </div>
                        <div className="cert-details">
                          <p className="cert-date text-gray">
                            📅 Diterbitkan: {new Date(cert.issued_at).toLocaleDateString('id-ID')}
                          </p>
                          <p className="cert-event-date text-gray">
                            🎯 Event: {new Date(cert.event_date).toLocaleDateString('id-ID')}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDownload(cert.id)}
                          className="btn-primary"
                        >
                          📥 UNDUH PDF
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="no-certificates">
                    <h3 className="text-light">Belum ada sertifikat</h3>
                    <p className="text-gray">
                      Ikuti kegiatan dan dapatkan sertifikat Anda!
                    </p>
                    <a href="/events" className="btn-secondary">
                      LIHAT KEGIATAN
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Login Required for My Certificates */}
          {activeTab === 'my' && !user && (
            <div className="login-required">
              <div className="login-card glass-card">
                <h2 className="section-title text-light">Login Diperlukan</h2>
                <p className="section-subtitle text-gray">
                  Silakan login untuk melihat sertifikat Anda
                </p>
                <a href="/login" className="btn-primary">
                  LOGIN SEKARANG
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Certificates;
