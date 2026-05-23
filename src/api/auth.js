import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:8081/api" });

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  return res.data;
};

export const register = async (name, email, password, role) => {
  const res = await API.post("/auth/register", { name, email, password, role });
  return res.data;
};

export default API;