import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('soonest');
  const [registering, setRegistering] = useState({});
  const { user } = useAuth();

  useEffect(() => {
    fetchEvents();
  }, [searchQuery, sortBy]);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/events', {
        params: {
          q: searchQuery,
          sort: sortBy
        }
      });
      setEvents(response.data.data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    if (!user) {
      alert('Silakan login terlebih dahulu');
      return;
    }

    setRegistering(prev => ({ ...prev, [eventId]: true }));
    
    try {
      await axios.post(`/events/${eventId}/register`);
      alert('Berhasil mendaftar event!');
      fetchEvents(); // Refresh events
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal mendaftar event');
    } finally {
      setRegistering(prev => ({ ...prev, [eventId]: false }));
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString.substring(0, 5);
  };

  if (loading) {
    return (
      <div className="events-page">
        <div className="loading">
          <div className="spinner"></div>
          <p>Memuat events...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="events-page">
      <div className="events-header gradient-bg">
        <div className="container">
          <h1 className="page-title text-light">KEGIATAN & LOMBA</h1>
          <p className="page-subtitle text-gray">
            Ikuti berbagai kegiatan menarik di SMKN 4 BOGOR
          </p>
        </div>
      </div>

      <div className="events-content">
        <div className="container">
          {/* Search and Filter */}
          <div className="events-controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Cari event..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button className="search-btn">🔍</button>
            </div>
            
            <div className="sort-controls">
              <label className="sort-label text-light">Urutkan:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="soonest">Terdekat</option>
                <option value="latest">Terbaru</option>
              </select>
            </div>
          </div>

          {/* Events Grid */}
          <div className="events-grid">
            {events.length === 0 ? (
              <div className="no-events">
                <h3 className="text-light">Tidak ada event ditemukan</h3>
                <p className="text-gray">Coba ubah kata kunci pencarian</p>
              </div>
            ) : (
              events.map((event) => (
                <div key={event.id} className="event-card glass-card">
                  {event.flyer_path && (
                    <div className="event-image">
                      <img 
                        src={`http://localhost:8000/storage/${event.flyer_path}`} 
                        alt={event.title}
                      />
                    </div>
                  )}
                  
                  <div className="event-content">
                    <div className="event-category">
                      {event.category || 'Event'}
                    </div>
                    
                    <h3 className="event-title text-light">{event.title}</h3>
                    
                    <p className="event-description text-gray">
                      {event.description}
                    </p>
                    
                    <div className="event-details">
                      <div className="event-detail">
                        <span className="detail-icon">📅</span>
                        <span className="detail-text text-light">
                          {formatDate(event.event_date)}
                        </span>
                      </div>
                      
                      <div className="event-detail">
                        <span className="detail-icon">⏰</span>
                        <span className="detail-text text-light">
                          {formatTime(event.start_time)} - {formatTime(event.end_time)}
                        </span>
                      </div>
                      
                      <div className="event-detail">
                        <span className="detail-icon">📍</span>
                        <span className="detail-text text-light">
                          {event.location}
                        </span>
                      </div>
                      
                      <div className="event-detail">
                        <span className="detail-icon">👥</span>
                        <span className="detail-text text-light">
                          {event.registrations_count || 0} / {event.max_participants} peserta
                        </span>
                      </div>
                    </div>
                    
                    <div className="event-actions">
                      {user ? (
                        <button
                          onClick={() => handleRegister(event.id)}
                          disabled={registering[event.id]}
                          className="btn-primary"
                        >
                          {registering[event.id] ? 'Mendaftar...' : 'DAFTAR SEKARANG'}
                        </button>
                      ) : (
                        <Link to="/login" className="btn-primary">
                          LOGIN UNTUK DAFTAR
                        </Link>
                      )}
                      
                      <Link to={`/events/${event.id}`} className="btn-secondary">
                        DETAIL
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
