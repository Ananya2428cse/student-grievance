import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",  // ⚠️ yahi backend link hai
});

export default api;