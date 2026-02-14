
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api", // Spring Boot endpoint
});

export const getDashboardMetrics = () => API.get("/dashboard");

export default API;
