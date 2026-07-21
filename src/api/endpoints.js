import api from './axios'

// --- Products ---
export const getProducts = (params) => api.get('/products', { params }).then((r) => r.data)
export const getProduct = (id) => api.get(`/products/${id}`).then((r) => r.data)
export const searchProducts = (q) =>
  api.get('/products', { params: { q } }).then((r) => r.data)

// --- Categories ---
export const getCategories = () => api.get('/categories').then((r) => r.data)

// --- Branches (filialdan olib ketish uchun) ---
export const getBranches = () => api.get('/branches').then((r) => r.data)

// --- Orders ---
export const createOrder = (order) => api.post('/orders', order).then((r) => r.data)
export const getOrders = (userId) =>
  api.get('/orders', { params: { userId } }).then((r) => r.data)

// --- Auth (mock) ---
export const findUser = (email) =>
  api.get('/users', { params: { email } }).then((r) => r.data)
export const registerUser = (user) => api.post('/users', user).then((r) => r.data)
