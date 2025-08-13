// lib/axios.js
import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:3003",
  headers: { "Content-Type": "application/json" },
  withCredentials: true // ✅ send cookies for all requests
});

export default instance;
