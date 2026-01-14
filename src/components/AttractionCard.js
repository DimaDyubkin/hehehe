import React from 'react';
import '../styles/App.css';

const AttractionCard = ({ attraction, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Удалить эту достопримечательность?')) {
      onDelete(attraction.id);
    }
  };

  return (
    <div className="attraction-card">
      <div className="attraction-image">
        <img src={attraction.image} alt={attraction.title} />
      </div>
      <div className="attraction-content">
        <h3>{attraction.title}</h3>
        <p className="location">{attraction.location}</p>
        <p className="description">{attraction.description}</p>
        <div className="attraction-footer">
          <span className="rating">★ {attraction.rating}</span>
          <span className="author">Добавил: {attraction.user}</span>
          {onDelete && (
            <button onClick={handleDelete} className="delete-btn">
              Удалить
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttractionCard;