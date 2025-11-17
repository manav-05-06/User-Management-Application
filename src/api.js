import axios from "axios";

const API = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  
});

export const fetchUsers = () => {
  return API.get("/users");
};

export const fetchUserById = (id) => {
  return API.get(`/users/${id}`);
};

export const createUser = (data) => {
  return API.post("/users", data);
};

export const updateUser = (id, data) => {
  return API.put(`/users/${id}`, data);
};

export const deleteUser = (id) => {
  return API.delete(`/users/${id}`);
};
