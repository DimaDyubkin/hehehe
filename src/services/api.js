import axios from 'axios';

const API = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Добавляем токен авторизации к запросам
API.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export default API;

// Функции для работы с API
export const authAPI = {
  register: (userData) => API.post('/users', userData),
  login: (email, password) => API.get(`/users?email=${email}&password=${password}`),
};

export const attractionsAPI = {
  getAll: () => API.get('/attractions'),
  create: (attraction) => API.post('/attractions', attraction),
  update: (id, data) => API.patch(`/attractions/${id}`, data),
  delete: (id) => API.delete(`/attractions/${id}`),
};

export const tripsAPI = {
  getAll: () => API.get('/trips'),
  getByUser: (userId) => API.get(`/trips?userId=${userId}`),
  create: (trip) => API.post('/trips', trip),
  update: (id, data) => API.patch(`/trips/${id}`, data),
  delete: (id) => API.delete(`/trips/${id}`),
};

export const markersAPI = {
  getAll: () => API.get('/markers'),
  create: (marker) => API.post('/markers', marker),
  delete: (id) => API.delete(`/markers/${id}`),
};

export const friendsAPI = {
  getAll: () => API.get('/friends'),
  add: (friendship) => API.post('/friends', friendship),
  remove: (id) => API.delete(`/friends/${id}`),
};

export const messagesAPI = {
  getAll: () => API.get('/messages'),
  create: (message) => API.post('/messages', message),
};