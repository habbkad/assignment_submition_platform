import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5002",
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
