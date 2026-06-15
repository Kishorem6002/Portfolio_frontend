// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || "https://portfolio-backend-1-90yx.onrender.com";

export const API_ENDPOINTS = {
  CONTACT: `${API_BASE_URL}/api/contact`,
};

export default API_BASE_URL;
