//import axios from 'axios';
//const api = axios.create({ baseURL: process.env.VUE_APP_API_URL || 'http://localhost:4000/api' });
//api.interceptors.request.use(config => {
//  const token = localStorage.getItem('token');
//  if (token) config.headers.Authorization = `Bearer ${token}`;
//  return config;
//});
//export default api;


import axios from 'axios';
import router from '../router'; // importe seu router

const api = axios.create({
  baseURL: process.env.VUE_APP_API_URL || 'http://localhost:4000/api'
});

// Adiciona token nos requests
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor de respostas para capturar erros 401
api.interceptors.response.use(
  response => response, // se OK, retorna
  error => {
    if (error.response && error.response.status === 401) {
      alert('Sessão expirada. Faça login novamente.');
      localStorage.removeItem('token'); // remove token expirado
      router.push('/login'); // redireciona para login
    }
    return Promise.reject(error);
  }
);

export default api;
