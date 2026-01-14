import React, { useState, useEffect, useRef } from 'react';
import { messagesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  
  const messagesEndRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    loadMessages();
    // Имитация WebSocket для чата (в реальном приложении нужно использовать Socket.io)
    const interval = setInterval(loadMessages, 3000);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    try {
      const response = await messagesAPI.getAll();
      setMessages(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Ошибка при загрузке сообщений:', error);
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !user) return;
    
    try {
      const messageData = {
        userId: user.id,
        userName: user.name,
        text: newMessage,
        timestamp: new Date().toISOString()
      };
      
      await messagesAPI.create(messageData);
      setNewMessage('');
      loadMessages();
      
    } catch (error) {
      console.error('Ошибка при отправке сообщения:', error);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('ru-RU', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!user) {
    return (
      <div className="auth-required">
        <h2>Требуется авторизация</h2>
        <p>Для участия в чате необходимо войти в аккаунт</p>
        <button onClick={() => window.location.href = '/login'} className="cta-btn">
          Войти
        </button>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>Общий чат путешественников</h1>
        <p>Общайтесь, делитесь опытом и планируйте совместные поездки</p>
      </div>
      
      <div className="chat-wrapper">
        <div className="chat-messages">
          {loading ? (
            <div className="loading">Загрузка сообщений...</div>
          ) : messages.length === 0 ? (
            <div className="empty-chat">
              <p>Пока нет сообщений. Будьте первым!</p>
            </div>
          ) : (
            messages.map((message) => (
              <div 
                key={message.id} 
                className={`message ${message.userId === user.id ? 'my-message' : 'other-message'}`}
              >
                <div className="message-header">
                  <span className="message-author">{message.userName}</span>
                  <span className="message-time">{formatTime(message.timestamp)}</span>
                </div>
                <div className="message-text">
                  {message.text}
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <form onSubmit={sendMessage} className="chat-input-form">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Введите сообщение..."
            className="chat-input"
          />
          <button type="submit" className="send-btn">
            Отправить
          </button>
        </form>
      </div>
      
      <div className="chat-info">
        <p>В чате {messages.length} сообщений</p>
      </div>
    </div>
  );
};

export default Chat;