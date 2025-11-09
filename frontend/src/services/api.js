import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_URL}/auth/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('access_token', access);

        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (userData) => api.post('/auth/register/', userData),
  login: (credentials) => api.post('/auth/login/', credentials),
};

// Product APIs
export const productAPI = {
  getAll: (params) => api.get('/products/', { params }),
  getById: (id) => api.get(`/products/${id}/`),
  search: (query) => api.get('/products/', { params: { search: query } }),
};

// Category APIs
export const categoryAPI = {
  getAll: () => api.get('/categories/'),
};

// Cart APIs
export const cartAPI = {
  get: () => api.get('/cart/my_cart/'),
  addItem: (productId, quantity = 1) =>
    api.post('/cart/add_item/', { product_id: productId, quantity }),
  removeItem: (itemId) => api.post('/cart/remove_item/', { item_id: itemId }),
  updateQuantity: (itemId, quantity) =>
    api.post('/cart/update_quantity/', { item_id: itemId, quantity }),
  clear: () => api.post('/cart/clear/'),
};

// Order APIs
export const orderAPI = {
  getAll: () => api.get('/orders/'),
  getById: (id) => api.get(`/orders/${id}/`),
  createFromCart: (shippingAddress) =>
    api.post('/orders/create_from_cart/', { shipping_address: shippingAddress }),
};

export default api;