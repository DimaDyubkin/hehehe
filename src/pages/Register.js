import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import '../styles/App.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }
    
    if (parseInt(formData.age) < 18) {
      setError('Минимальный возраст - 18 лет');
      return;
    }
    
    setLoading(true);
    
    try {
      // Проверяем, нет ли пользователя с таким email
      const checkResponse = await authAPI.login(formData.email, formData.password);
      if (checkResponse.data.length > 0) {
        setError('Пользователь с таким email уже существует');
        setLoading(false);
        return;
      }
      
      // Создаем нового пользователя
      const userData = {
        name: formData.name,
        age: parseInt(formData.age),
        email: formData.email,
        password: formData.password,
        createdAt: new Date().toISOString(),
        token: `token_${Date.now()}`
      };
      
      const response = await authAPI.register(userData);
      
      // Вход после регистрации
      login(response.data);
      navigate('/');
      
    } catch (error) {
      setError('Ошибка при регистрации. Попробуйте еще раз.');
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Регистрация</h2>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Имя</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Введите ваше имя"
            />
          </div>
          
          <div className="form-group">
            <label>Возраст</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              min="18"
              placeholder="Введите ваш возраст"
            />
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Введите ваш email"
            />
          </div>
          
          <div className="form-group">
            <label>Пароль</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Придумайте пароль"
              minLength="6"
            />
          </div>
          
          <div className="form-group">
            <label>Подтверждение пароля</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Повторите пароль"
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
        </form>
        
        <div className="auth-links">
          <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
          <p><Link to="/">Вернуться на главную</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register; 