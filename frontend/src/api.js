// // src/api.js
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:8080", // backend server
//   withCredentials: true,            // needed if using cookies/sessions
// });

// export default api;

// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
