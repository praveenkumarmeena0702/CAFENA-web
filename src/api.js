// Central API base URL
// In production (Vercel), set VITE_API_URL to your Render backend URL
// In local dev, Vite proxy handles /api -> localhost:8080
const API_BASE = import.meta.env.VITE_API_URL || ''

export const apiUrl = (path) => `${API_BASE}${path}`
