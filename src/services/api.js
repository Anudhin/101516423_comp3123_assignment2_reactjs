
import axios from 'axios';


export const API_BASE_URL = 'https://comp3123-assignment1-backend.onrender.com';


export const SIGNUP_ENDPOINT = '/api/v1/user/signup';
export const LOGIN_ENDPOINT = '/api/v1/user/login';


export const EMPLOYEES_ENDPOINT = '/api/v1/emp/employees';
export const EMPLOYEE_SEARCH_ENDPOINT = '/api/v1/emp/employees/search';


const api = axios.create({
  baseURL: API_BASE_URL,
});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
