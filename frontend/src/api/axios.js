import axios from "axios";

export const apiLocal = axios.create({
  baseURL: "http://localhost:8000", // La dirección por defecto de FastAPI
});