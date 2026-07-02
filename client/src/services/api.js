import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

API.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export const LoginUser = (userData) => API.post("/auth/login", userData);
export const RegisterUser = (credentials) =>
  API.post("/auth/register", credentials);

export const GetAllChats = () => API.get("/chats");
export const AccessChat = (userId) => API.post("/chats", { contactId:userId });

export const SendMsg = (messageData) => API.post("/message", messageData);
export const GetAllMessages = (chatId) => API.get(`/message/${chatId}`);
