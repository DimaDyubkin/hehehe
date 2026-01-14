import React, { useState, useEffect } from 'react';
import { friendsAPI, authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import '../styles/App.css';

const Friends = () => {
  const [users, setUsers] = useState([]);
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      // Загружаем всех пользователей
      const usersResponse = await authAPI.login('', '');
      const allUsers = usersResponse.data.filter(u => u.id !== user.id);
      setUsers(allUsers);
      
      // Загружаем друзей
      const friendsResponse = await friendsAPI.getAll();
      const userFriends = friendsResponse.data.filter(f => 
        f.userId === user.id || f.friendId === user.id
      );
      setFriends(userFriends);
      
      // Имитация загрузки заявок в друзья
      setFriendRequests([]);
      
      setLoading(false);
    } catch (error) {
      console.error('Ошибка при загрузке данных:', error);
      setLoading(false);
    }
  };

  const addFriend = async (friendId) => {
    try {
      const friendData = {
        userId: user.id,
        friendId,
        status: 'pending',
        createdAt: new Date().toISOString()
      };
      
      await friendsAPI.add(friendData);
      loadData();
    } catch (error) {
      console.error('Ошибка при добавлении друга:', error);
    }
  };

  const removeFriend = async (friendshipId) => {
    try {
      await friendsAPI.remove(friendshipId);
      loadData();
    } catch (error) {
      console.error('Ошибка при удалении друга:', error);
    }
  };

  const isFriend = (userId) => {
    return friends.some(f => 
      (f.userId === user.id && f.friendId === userId) ||
      (f.userId === userId && f.friendId === user.id)
    );
  };

  const getFriendshipId = (userId) => {
    const friendship = friends.find(f => 
      (f.userId === user.id && f.friendId === userId) ||
      (f.userId === userId && f.friendId === user.id)
    );
    return friendship ? friendship.id : null;
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!user) {
    return (
      <div className="auth-required">
        <h2>Требуется авторизация</h2>
        <p>Для просмотра друзей необходимо войти в аккаунт</p>
        <button onClick={() => window.location.href = '/login'} className="cta-btn">
          Войти
        </button>
      </div>
    );
  }

  return (
    <div className="friends-container">
      <div className="friends-header">
        <h1>Друзья</h1>
        <p>Найдите друзей для совместных путешествий</p>
      </div>
      
      <div className="search-section">
        <input
          type="text"
          placeholder="Поиск пользователей по имени или email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="friends-content">
        <div className="users-list">
          <h3>Пользователи</h3>
          
          {loading ? (
            <div className="loading">Загрузка...</div>
          ) : filteredUsers.length === 0 ? (
            <div className="empty-state">
              <p>Пользователи не найдены</p>
            </div>
          ) : (
            <div className="users-grid">
              {filteredUsers.map(person => (
                <div key={person.id} className="user-card">
                  <div className="user-avatar">
                    {person.name.charAt(0)}
                  </div>
                  <div className="user-info">
                    <h4>{person.name}</h4>
                    <p className="user-email">{person.email}</p>
                    <p className="user-age">Возраст: {person.age}</p>
                  </div>
                  <div className="user-actions">
                    {isFriend(person.id) ? (
                      <button 
                        onClick={() => removeFriend(getFriendshipId(person.id))}
                        className="remove-btn"
                      >
                        Удалить из друзей
                      </button>
                    ) : (
                      <button 
                        onClick={() => addFriend(person.id)}
                        className="add-friend-btn"
                      >
                        Добавить в друзья
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="my-friends">
          <h3>Мои друзья</h3>
          
          {friends.length === 0 ? (
            <div className="empty-state">
              <p>У вас пока нет друзей</p>
            </div>
          ) : (
            <div className="friends-grid">
              {friends.map(friendship => {
                const friendId = friendship.userId === user.id ? friendship.friendId : friendship.userId;
                const friend = users.find(u => u.id === friendId);
                
                if (!friend) return null;
                
                return (
                  <div key={friendship.id} className="friend-card">
                    <div className="friend-avatar">
                      {friend.name.charAt(0)}
                    </div>
                    <div className="friend-info">
                      <h4>{friend.name}</h4>
                      <p>{friend.email}</p>
                    </div>
                    <div className="friend-actions">
                      <button className="message-btn">Написать</button>
                      <button 
                        onClick={() => removeFriend(friendship.id)}
                        className="remove-btn"
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Friends;