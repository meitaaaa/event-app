import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero gradient-bg">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              SMKN 4 BOGOR
              <span className="hero-subtitle">EVENT CENTER</span>
            </h1>
            <p className="hero-description">
              Platform terpadu untuk mengelola kegiatan, lomba, dan sertifikat 
              di SMK Negeri 4 Bogor. Bergabunglah dengan berbagai event menarik!
            </p>
            <div className="hero-buttons">
              <Link to="/events" className="btn-primary">
                LIHAT KEGIATAN
              </Link>
              <Link to="/certificates" className="btn-secondary">
                CARI SERTIFIKAT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="container">
          <h2 className="section-title text-light">Prestasi SMKN 4 BOGOR</h2>
          <div className="stats-grid">
            <div className="stats-card">
              <div className="stats-icon">🏆</div>
              <h3 className="stats-number">150+</h3>
              <p className="stats-label">Penghargaan Sirah</p>
            </div>
            <div className="stats-card">
              <div className="stats-icon">👥</div>
              <h3 className="stats-number">2000+</h3>
              <p className="stats-label">Siswa Aktif</p>
            </div>
            <div className="stats-card">
              <div className="stats-icon">🎓</div>
              <h3 className="stats-number">12</h3>
              <p className="stats-label">Program Keahlian</p>
            </div>
            <div className="stats-card">
              <div className="stats-icon">📅</div>
              <h3 className="stats-number">50+</h3>
              <p className="stats-label">Kegiatan per Tahun</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="featured-events">
        <div className="container">
          <h2 className="section-title text-light">Event Terbaru</h2>
          <div className="events-grid">
            <div className="event-card gradient-bg-alt">
              <div className="event-category">Teknologi</div>
              <h3 className="event-title">Lomba Programming</h3>
              <p className="event-description">
                Kompetisi pemrograman untuk siswa SMK se-Bogor
              </p>
              <div className="event-meta">
                <span className="event-date">📅 15 Sep 2024</span>
                <span className="event-location">📍 Lab Komputer</span>
              </div>
            </div>
            
            <div className="event-card" style={{background: 'linear-gradient(135deg, #F97316, #EF4444)'}}>
              <div className="event-category">Seni</div>
              <h3 className="event-title">Festival Budaya</h3>
              <p className="event-description">
                Pameran seni dan budaya tradisional Indonesia
              </p>
              <div className="event-meta">
                <span className="event-date">📅 20 Sep 2024</span>
                <span className="event-location">📍 Aula Utama</span>
              </div>
            </div>
            
            <div className="event-card" style={{background: 'linear-gradient(135deg, #8B5CF6, #EC4899)'}}>
              <div className="event-category">Pameran</div>
              <h3 className="event-title">Expo Karya Siswa</h3>
              <p className="event-description">
                Pameran hasil karya dan inovasi siswa SMKN 4 Bogor
              </p>
              <div className="event-meta">
                <span className="event-date">📅 25 Sep 2024</span>
                <span className="event-location">📍 Hall Pameran</span>
              </div>
            </div>
          </div>
          
          <div className="cta-section">
            <Link to="/events" className="btn-primary large">
              LIHAT SEMUA KEGIATAN
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content glass-card">
            <h2 className="section-title text-light">Tentang SMKN 4 BOGOR</h2>
            <p className="about-text text-gray">
              SMK Negeri 4 Bogor adalah sekolah menengah kejuruan yang berkomitmen 
              menghasilkan lulusan berkualitas dan siap kerja. Dengan berbagai program 
              keahlian dan fasilitas modern, kami terus berinovasi dalam pendidikan 
              vokasi di era digital.
            </p>
            <Link to="/about" className="btn-secondary">
              TENTANG SEKOLAH
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
