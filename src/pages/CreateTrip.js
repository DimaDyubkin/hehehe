import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tripsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const CreateTrip = () => {
  const [formData, setFormData] = useState({
    title: '',
    route: '',
    date: '',
    time: '',
    seats: 1,
    description: '',
    meetingPoint: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!user) {
      setError('Требуется авторизация');
      return;
    }
    
    if (new Date(formData.date) < new Date()) {
      setError('Дата поездки не может быть в прошлом');
      return;
    }
    
    setLoading(true);
    
    try {
      const tripData = {
        ...formData,
        userId: user.id,
        userName: user.name,
        availableSeats: formData.seats,
        status: 'active',
        createdAt: new Date().toISOString(),
        participants: []
      };
      
      await tripsAPI.create(tripData);
      navigate('/booking');
      
    } catch (error) {
      setError('Ошибка при создании поездки. Попробуйте еще раз.');
      console.error('Create trip error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="auth-required">
        <h2>Требуется авторизация</h2>
        <p>Для создания поездки необходимо войти в аккаунт</p>
        <button onClick={() => navigate('/login')} className="cta-btn">
          Войти
        </button>
      </div>
    );
  }

  return (
    <div className="create-trip-container">
      <div className="create-trip-card">
        <h2>Создание новой поездки</h2>
        
        <form onSubmit={handleSubmit} className="trip-form">
          <div className="form-group">
            <label>Название поездки *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Например: Путешествие в горы"
            />
          </div>
          
          <div className="form-group">
            <label>Маршрут *</label>
            <input
              type="text"
              name="route"
              value={formData.route}
              onChange={handleChange}
              required
              placeholder="Например: Москва - Казань - Екатеринбург"
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label>Дата поездки *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Время отправления *</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Количество мест *</label>
              <input
                type="number"
                name="seats"
                value={formData.seats}
                onChange={handleChange}
                required
                min="1"
                max="50"
              />
            </div>
          </div>
          
          <div className="form-group">
            <label>Место встречи</label>
            <input
              type="text"
              name="meetingPoint"
              value={formData.meetingPoint}
              onChange={handleChange}
              placeholder="Где собираемся?"
            />
          </div>
          
          <div className="form-group">
            <label>Описание поездки</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Расскажите о планах, условиях, требованиях..."
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-actions">
            <button type="submit" className="create-btn" disabled={loading}>
              {loading ? 'Создание...' : 'Создать поездку'}
            </button>
            <button 
              type="button" 
              className="cancel-btn"
              onClick={() => navigate('/booking')}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTrip;