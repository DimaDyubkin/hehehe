import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';

// Страницы
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Attractions from './pages/Attractions';
import Booking from './pages/Booking';
import CreateTrip from './pages/CreateTrip';
import MapPage from './pages/MapPage';
import Friends from './pages/Friends';
import Chat from './pages/Chat';

import './styles/App.css';

// Компонент для защищенных маршрутов
const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/attractions" element={<Attractions />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/create-trip" element={<CreateTrip />} />
              <Route path="/map" element={<MapPage />} />
              <Route 
                path="/friends" 
                element={
                  <PrivateRoute>
                    <Friends />
                  </PrivateRoute>
                } 
              />
              <Route 
                path="/chat" 
                element={
                  <PrivateRoute>
                    <Chat />
                  </PrivateRoute>
                } 
              />
            </Routes>
          </div>
          
          <footer className="footer">
            <p>© 2024 TravelBook. Все права защищены.</p>
            <p>Путешествуйте с нами!</p>
          </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;