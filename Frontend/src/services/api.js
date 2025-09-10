import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5155/api", // آدرس بک‌اندت
});

export default api;
