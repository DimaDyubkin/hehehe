import React from 'react';
import '../styles/App.css';

const TripCard = ({ trip, onDelete }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU');
  };

  return (
    <div className="trip-card">
      <div className="trip-header">
        <h3>{trip.title}</h3>
        <span className={`status ${trip.status}`}>
          {trip.status === 'active' ? 'Активна' : 'Завершена'}
        </span>
      </div>
      
      <div className="trip-info">
        <div className="info-row">
          <span className="label">Маршрут:</span>
          <span className="value">{trip.route}</span>
        </div>
        <div className="info-row">
          <span className="label">Время:</span>
          <span className="value">{trip.time}</span>
        </div>
        <div className="info-row">
          <span className="label">Дата:</span>
          <span className="value">{formatDate(trip.date)}</span>
        </div>
        <div className="info-row">
          <span className="label">Мест в транспорте:</span>
          <span className="value">{trip.seats}</span>
        </div>
        <div className="info-row">
          <span className="label">Свободных мест:</span>
          <span className="value">{trip.availableSeats}</span>
        </div>
      </div>
      
      <div className="trip-footer">
        <button className="join-btn">Присоединиться</button>
        {onDelete && (
          <button onClick={() => onDelete(trip.id)} className="delete-btn">
            Удалить
          </button>
        )}
      </div>
    </div>
  );
};

export default TripCard;