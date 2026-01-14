import React from 'react';
import MapComponent from '../components/MapComponent';
import '../styles/App.css';

const MapPage = () => {
  return (
    <div className="map-page">
      <div className="page-header">
        <h1>Интерактивная карта</h1>
        <p>Добавляйте метки интересных мест. Выберите публичные или личные метки</p>
      </div>
      
      <MapComponent />
      
      <div className="map-legend">
        <h3>Легенда:</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-color public"></span>
            <span>Публичные метки</span>
          </div>
          <div className="legend-item">
            <span className="legend-color private"></span>
            <span>Личные метки</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;