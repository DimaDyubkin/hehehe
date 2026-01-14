import React, { useState, useEffect } from 'react';
import { attractionsAPI } from '../services/api';
import AttractionCard from '../components/AttractionCard';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const Attractions = () => {
  const [attractions, setAttractions] = useState([]);
  const [newAttraction, setNewAttraction] = useState({
    title: '',
    description: '',
    location: '',
    image: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();

  useEffect(() => {
    loadAttractions();
  }, []);

  const loadAttractions = async () => {
    try {
      const response = await attractionsAPI.getAll();
      setAttractions(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Ошибка при загрузке:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setNewAttraction({
      ...newAttraction,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      alert('Требуется авторизация');
      return;
    }
    
    try {
      const attractionData = {
        ...newAttraction,
        user: user.name,
        rating: 4.5,
        createdAt: new Date().toISOString()
      };
      
      await attractionsAPI.create(attractionData);
      setNewAttraction({
        title: '',
        description: '',
        location: '',
        image: ''
      });
      setShowForm(false);
      loadAttractions();
      
    } catch (error) {
      console.error('Ошибка при добавлении:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await attractionsAPI.delete(id);
      loadAttractions();
    } catch (error) {
      console.error('Ошибка при удалении:', error);
    }
  };

  return (
    <div className="attractions-container">
      <div className="page-header">
        <h1>Достопримечательности</h1>
        <p>Открывайте новые места, добавленные нашими пользователями</p>
        
        {user && (
          <button 
            onClick={() => setShowForm(!showForm)} 
            className="add-attraction-btn"
          >
            {showForm ? 'Отменить' : 'Добавить место'}
          </button>
        )}
      </div>
      
      {showForm && user && (
        <div className="add-attraction-form">
          <h3>Добавить новую достопримечательность</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="title"
                placeholder="Название места"
                value={newAttraction.title}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="text"
                name="location"
                placeholder="Местоположение (город, страна)"
                value={newAttraction.location}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input
                type="text"
                name="image"
                placeholder="URL изображения"
                value={newAttraction.image}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="form-group">
              <textarea
                name="description"
                placeholder="Описание достопримечательности"
                value={newAttraction.description}
                onChange={handleInputChange}
                required
                rows="3"
              />
            </div>
            
            <button type="submit" className="submit-btn">
              Добавить
            </button>
          </form>
        </div>
      )}
      
      <div className="attractions-list">
        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : attractions.length === 0 ? (
          <div className="empty-state">
            <p>Пока нет добавленных достопримечательностей. Будьте первым!</p>
          </div>
        ) : (
          <div className="attractions-grid">
            {attractions.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                onDelete={user && user.name === attraction.user ? handleDelete : null}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Attractions;