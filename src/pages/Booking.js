import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tripsAPI } from '../services/api';
import TripCard from '../components/TripCard';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const Booking = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const response = await tripsAPI.getAll();
      setTrips(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Ошибка при загрузке поездок:', error);
      setLoading(false);
    }
  };

  const handleDeleteTrip = async (id) => {
    try {
      await tripsAPI.delete(id);
      loadTrips();
    } catch (error) {
      console.error('Ошибка при удалении поездки:', error);
    }
  };

  return (
    <div className="booking-container">
      <div className="booking-header">
        <h1>Бронирование поездок</h1>
        <p>Присоединяйтесь к существующим поездкам или создавайте свои</p>
        
        {user && (
          <Link to="/create-trip" className="create-trip-btn">
            Создать поездку
          </Link>
        )}
      </div>
      
      <div className="trips-section">
        <h2>Доступные поездки</h2>
        
        {loading ? (
          <div className="loading">Загрузка поездок...</div>
        ) : trips.length === 0 ? (
          <div className="empty-state">
            <p>Пока нет доступных поездок. Будьте первым!</p>
            {user && (
              <Link to="/create-trip" className="cta-btn">
                Создать первую поездку
              </Link>
            )}
          </div>
        ) : (
          <div className="trips-grid">
            {trips.map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onDelete={user && user.id === trip.userId ? handleDeleteTrip : null}
              />
            ))}
          </div>
        )}
      </div>
      
      {!user && (
        <div className="auth-required">
          <h3>Для создания поездки требуется авторизация</h3>
          <div className="auth-buttons">
            <Link to="/login" className="cta-btn">Войти</Link>
            <Link to="/register" className="cta-btn secondary">Зарегистрироваться</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;