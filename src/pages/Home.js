import React, { useState, useEffect } from 'react';
import { attractionsAPI } from '../services/api';
import AttractionCard from '../components/AttractionCard';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const Home = () => {
  const [attractions, setAttractions] = useState([]);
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
      console.error('Ошибка при загрузке достопримечательностей:', error);
      setLoading(false);
    }
  };

  const handleDeleteAttraction = async (id) => {
    try {
      await attractionsAPI.delete(id);
      loadAttractions();
    } catch (error) {
      console.error('Ошибка при удалении:', error);
    }
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>Добро пожаловать в TravelBook</h1>
        <p>Открывайте новые места, планируйте поездки и делитесь впечатлениями</p>
      </header>
      
      <section className="attractions-section">
        <div className="section-header">
          <h2>Лента достопримечательностей</h2>
          {user && (
            <button className="add-btn" onClick={() => window.location.href = '/attractions?add=true'}>
              Добавить место
            </button>
          )}
        </div>
        
        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : (
          <div className="attractions-grid">
            {attractions.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                onDelete={user && user.name === attraction.user ? handleDeleteAttraction : null}
              />
            ))}
          </div>
        )}
      </section>
      
      {!user && (
        <section className="auth-prompt">
          <h3>Присоединяйтесь к сообществу путешественников!</h3>
          <p>Зарегистрируйтесь, чтобы создавать поездки, добавлять друзей и многое другое</p>
          <div className="auth-buttons">
            <a href="/register" className="cta-btn">Зарегистрироваться</a>
            <a href="/login" className="cta-btn secondary">Войти</a>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;