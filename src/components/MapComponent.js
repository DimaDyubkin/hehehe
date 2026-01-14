import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { markersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import 'leaflet/dist/leaflet.css';
import '../styles/App.css';

const MapComponent = () => {
  const [markers, setMarkers] = useState([]);
  const [newMarker, setNewMarker] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadMarkers();
  }, []);

  const loadMarkers = async () => {
    try {
      const response = await markersAPI.getAll();
      setMarkers(response.data);
    } catch (error) {
      console.error('Ошибка при загрузке маркеров:', error);
    }
  };

  const handleMapClick = (e) => {
    if (user) {
      setNewMarker({
        lat: e.latlng.lat,
        lng: e.latlng.lng
      });
    }
  };

  const saveMarker = async () => {
    if (!user || !newMarker) return;

    const markerData = {
      ...newMarker,
      title,
      description,
      isPublic,
      userId: user.id,
      userName: user.name,
      createdAt: new Date().toISOString()
    };

    try {
      await markersAPI.create(markerData);
      setNewMarker(null);
      setTitle('');
      setDescription('');
      loadMarkers();
    } catch (error) {
      console.error('Ошибка при сохранении маркера:', error);
    }
  };

  const deleteMarker = async (id) => {
    try {
      await markersAPI.delete(id);
      loadMarkers();
    } catch (error) {
      console.error('Ошибка при удалении маркера:', error);
    }
  };

  return (
    <div className="map-container">
      <div className="map-controls">
        <h3>Карта достопримечательностей</h3>
        <p>Кликните на карте, чтобы добавить метку</p>
      </div>
      
      <div className="map-wrapper">
        <MapContainer
          center={[55.7558, 37.6173]}
          zoom={10}
          style={{ height: '500px', width: '100%' }}
          onClick={handleMapClick}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {markers.map((marker) => (
            <Marker key={marker.id} position={[marker.lat, marker.lng]}>
              <Popup>
                <div className="marker-popup">
                  <h4>{marker.title}</h4>
                  <p>{marker.description}</p>
                  <p><small>Добавил: {marker.userName}</small></p>
                  {marker.userId === user?.id && (
                    <button 
                      onClick={() => deleteMarker(marker.id)}
                      className="delete-btn"
                    >
                      Удалить
                    </button>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
          
          {newMarker && (
            <Marker position={[newMarker.lat, newMarker.lng]}>
              <Popup>
                Новая метка
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
      
      {newMarker && user && (
        <div className="marker-form">
          <h4>Добавить метку</h4>
          <input
            type="text"
            placeholder="Название"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Описание"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <label>
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
            />
            Публичная метка
          </label>
          <div className="form-actions">
            <button onClick={saveMarker} className="save-btn">
              Сохранить
            </button>
            <button onClick={() => setNewMarker(null)} className="cancel-btn">
              Отмена
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapComponent;