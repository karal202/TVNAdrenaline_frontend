// utils/api.js - TVNAdrenaline Frontend API + WebSocket Real-time
// ✅ FIXED VERSION - All functions working

import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = process.env.REACT_APP_API_URL || 'https://tvnadrenaline-backend.onrender.com/api';
const WS_URL = process.env.REACT_APP_WS_URL || 'wss://tvnadrenaline-backend.onrender.com';

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

// ==================== AXIOS INTERCEPTORS ====================
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      logout();
      window.location.href = '/login?expired=1';
    }
    const msg = error.response?.data?.message || error.message || 'Lỗi mạng';
    return Promise.reject(new Error(msg));
  }
);

// ==================== DEVICE & SESSION HELPERS ====================
const getDeviceId = () => {
  let deviceId = localStorage.getItem('deviceId');
  if (!deviceId) {
    deviceId = 'device_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('deviceId', deviceId);
  }
  return deviceId;
};

const saveSession = (sessionToken, expiresAt) => {
  localStorage.setItem('sessionToken', sessionToken);
  localStorage.setItem('sessionExpiresAt', expiresAt);
};

const getSessionToken = () => localStorage.getItem('sessionToken');

const clearSession = () => {
  localStorage.removeItem('sessionToken');
  localStorage.removeItem('sessionExpiresAt');
};

// ==================== WEBSOCKET REAL-TIME ====================
class RealtimeService {
  constructor() {
    this.ws = null;
    this.callbacks = {};
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 10;
    this.reconnectDelay = 3000;
    this.forceLogoutHandled = false;
  }

  connect(token) {
    if (this.ws?.readyState === WebSocket.OPEN) return;
    this.ws = new WebSocket(WS_URL);

    this.ws.onopen = () => {
      console.log('✅ WebSocket Connected');
      this.reconnectAttempts = 0;
      this.forceLogoutHandled = false;
      
      const sessionToken = getSessionToken();
      const deviceId = getDeviceId();
      
      this.ws.send(JSON.stringify({
        type: 'auth',
        token,
        sessionToken,
        deviceId
      }));
    };

    this.ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === 'force_logout' && !this.forceLogoutHandled) {
          this.forceLogoutHandled = true;
          this.handleForceLogout(msg.message);
          return;
        }
        this.handleMessage(msg);
      } catch (err) {
        console.error('WebSocket parse error:', err);
      }
    };

    this.ws.onclose = () => {
      console.log('❌ WebSocket Disconnected');
      if (!this.forceLogoutHandled) {
        this.attemptReconnect(token);
      }
    };

    this.ws.onerror = (err) => {
      console.error('❌ WebSocket Error:', err);
    };
  }

  handleForceLogout(message) {
    console.warn('🚫 Force logout:', message);
    clearSession();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    
    toast.error('Tài khoản đã đăng nhập từ thiết bị khác', {
      duration: 5000,
      position: 'top-center',
    });
    
    setTimeout(() => {
      window.location.href = '/login?reason=force_logout';
    }, 2000);
  }

  attemptReconnect(token) {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('❌ Max reconnect attempts reached');
      return;
    }

    setTimeout(() => {
      console.log(`🔄 Reconnecting... (${this.reconnectAttempts + 1}/${this.maxReconnectAttempts})`);
      this.reconnectAttempts++;
      this.connect(token);
    }, this.reconnectDelay);
  }

  handleMessage(msg) {
    console.log('📨 WebSocket Message:', msg);
    const handler = this.callbacks[msg.type];
    if (handler) handler(msg);
  }

  on(type, callback) {
    this.callbacks[type] = callback;
  }

  off(type) {
    delete this.callbacks[type];
  }

  send(message) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    }
  }

  startPing() {
    this.pingInterval = setInterval(() => {
      this.send({ type: 'ping' });
    }, 25000);
  }

  stopPing() {
    if (this.pingInterval) clearInterval(this.pingInterval);
  }

  disconnect() {
    this.stopPing();
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

export const realtime = new RealtimeService();
export { getDeviceId, getSessionToken, saveSession, clearSession };

// ==================== AUTH ====================
export const authAPI = {
  login: async (emailOrPhone, password) => {
    const deviceId = getDeviceId();
    const response = await api.post('/auth/login', {
      emailOrPhone,
      password,
      deviceId,
      userAgent: navigator.userAgent,
      ipAddress: null
    });
    
    if (response.data.sessionToken) {
      saveSession(response.data.sessionToken, response.data.expiresAt);
    }
    
    return response;
  },

  register: async (name, phone, email, password) => {
    const deviceId = getDeviceId();
    const response = await api.post('/auth/register', {
      name,
      phone,
      email,
      password,
      deviceId,
      userAgent: navigator.userAgent
    });
    
    if (response.data.sessionToken) {
      saveSession(response.data.sessionToken, response.data.expiresAt);
    }
    
    return response;
  },

  logout: async () => {
    const sessionToken = getSessionToken();
    const deviceId = getDeviceId();
    
    try {
      await api.post('/auth/logout', { sessionToken, deviceId });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      clearSession();
      realtime.disconnect();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  logoutAll: async () => {
    try {
      await api.post('/auth/logout-all');
    } catch (err) {
      console.error('Logout all error:', err);
    } finally {
      clearSession();
      realtime.disconnect();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  },

  me: () => api.get('/auth/me'),
  getMySessions: () => api.get('/my/sessions'),
  
  forgotPassword: (email) =>
    api.post('/auth/forgot-password', { email }),
  
  verifyOTP: (email, otp) =>
    api.post('/auth/verify-otp', { email, otp }),
  
  resetPassword: (email, otp, newPassword) =>
    api.post('/auth/reset-password', { email, otp, newPassword }),
};

// ==================== PUBLIC ====================
export const publicAPI = {
  getCenters: () => api.get('/centers'),
  getVaccines: () => api.get('/vaccines'),
  getAvailableSlots: (centerId, date) =>
    api.get('/timeslots/available', { params: { centerId, date } }),
};

// ==================== USER ====================
export const userAPI = {
  // Bookings
  getMyBookings: () => api.get('/my/bookings'),
  createBooking: (data) => api.post('/bookings', data),
  cancelBooking: (bookingId, reason) =>
    api.patch(`/bookings/${bookingId}/cancel`, { reason }),
  getBookingQR: (bookingId) => api.get(`/bookings/${bookingId}/qr`),

  // Slots
  getAvailableSlots: (centerId, date) =>
    api.get('/timeslots/available', { params: { centerId, date } }),
  reserveSlot: (timeSlotId) =>
    api.post('/timeslots/reserve', { timeSlotId }),
  releaseSlot: (timeSlotId) =>
    api.post('/timeslots/release', { timeSlotId }),

  // Notifications
  getMyNotifications: () => api.get('/my/notifications'),
  markNotificationRead: (id) => api.patch(`/notifications/${id}/read`),
  
  // Profile Management - ⭐ FIXED
  updateProfile: (data) => api.patch('/auth/profile', data),
  changePassword: (currentPassword, newPassword) =>
    api.post('/auth/change-password', { currentPassword, newPassword }),
  deleteAccount: () => api.delete('/auth/account'),
};

// ==================== STAFF & ADMIN ====================
export const staffAPI = {
  getMe: () => api.get('/staff/me'),

  getBookings: (filters = {}) => api.get('/staff/bookings', { params: filters }),

  confirmBooking: (bookingId) => 
    api.patch(`/staff/bookings/${bookingId}/confirm`),

  rejectBooking: (bookingId, reason) => 
    api.patch(`/staff/bookings/${bookingId}/reject`, { reason }),

  checkIn: (bookingId) => 
    api.patch(`/staff/bookings/${bookingId}/checkin`),
  
  completeInjection: (bookingId, data) =>
    api.post(`/staff/bookings/${bookingId}/complete`, data),

  markNoShow: (bookingId) =>
    api.patch(`/staff/bookings/${bookingId}/no-show`),

  getStats: (date) => api.get('/staff/stats', { params: { date } }),

  search: (q) => api.get('/staff/search', { params: { q } }),

  qrCheckIn: (qrData) => api.post('/staff/qr-checkin', { qrData }),

  sendNotificationToUser: (userId, title, message, type = 'info') => 
    api.post('/staff/send-notification', { userId, title, message, type }),

  getUsers: (search = '') => api.get('/staff/users', { params: { search } }),
};

export const adminAPI = {
  // Dashboard
  getDashboard: () => api.get('/admin/dashboard'),
  
  // Users
  getUsers: (params) => api.get('/admin/users', { params }),
  toggleUserStatus: (userId) => api.patch(`/admin/users/${userId}/toggle-status`),
  
  // Staff
  getStaff: () => api.get('/admin/staff'),
  createStaff: (data) => api.post('/admin/staff', data),
  updateStaff: (id, data) => api.put(`/admin/staff/${id}`, data),
  deleteStaff: (id) => api.delete(`/admin/staff/${id}`),
  
  // Centers
  getCenters: () => api.get('/admin/centers'),
  createCenter: (data) => api.post('/admin/centers', data),
  updateCenter: (id, data) => api.put(`/admin/centers/${id}`, data),
  deleteCenter: (id) => api.delete(`/admin/centers/${id}`),
  
  // Vaccines
  getVaccines: () => api.get('/admin/vaccines'),
  createVaccine: (data) => api.post('/admin/vaccines', data),
  updateVaccine: (id, data) => api.put(`/admin/vaccines/${id}`, data),
  deleteVaccine: (id) => api.delete(`/admin/vaccines/${id}`),
  
  // Bookings
  getAllBookings: (filters = {}) => api.get('/admin/bookings', { params: filters }),
  completeInjection: (bookingId, data) => api.post(`/admin/bookings/${bookingId}/complete`, data),
};

// ==================== PAYMENT API ====================
export const paymentAPI = {
  createPayment: (bookingId, method) =>
    api.post('/payment/create', { bookingId, method }),
  getPaymentStatus: (orderId) =>
    api.get(`/payment/status/${orderId}`),
  getPaymentHistory: () =>
    api.get('/payment/history'),
  cancelPayment: (bookingId) =>
    api.post('/payment/cancel', { bookingId }),
};

// ==================== AUTH HELPERS ====================
export const saveAuth = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  realtime.connect(token);
  realtime.startPing();
};

export const getCurrentUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

export const isLoggedIn = () => !!localStorage.getItem('token');

export const hasRole = (roles = []) => {
  const user = getCurrentUser();
  return user && roles.includes(user.role);
};

export const logout = () => {
  realtime.disconnect();
  clearSession();
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login';
};

// ==================== AUTO CONNECT ====================
if (isLoggedIn()) {
  const token = localStorage.getItem('token');
  realtime.connect(token);
  realtime.startPing();
}

export default api;