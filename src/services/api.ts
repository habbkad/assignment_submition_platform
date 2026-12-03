import axios from "axios";

export const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ||
  process.env.REACT_APP_API_URL ||
  "http://localhost:5002";

export const UPLOADS_BASE_URL =
  process.env.REACT_APP_UPLOADS_URL || API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const buildAuthHeaders = (token?: string) =>
  token
    ? {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
        "Content-Type": "application/json;charset=UTF-8",
      }
    : {
        Accept: "application/json",
        "Content-Type": "application/json;charset=UTF-8",
      };

export default api;
