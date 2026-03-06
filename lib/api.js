import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://192.168.18.9:5000/api/auth",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export default apiClient;
