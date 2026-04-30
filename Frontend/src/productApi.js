import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:4000/api/products"
});

// GET all products
export const getProducts = () => API.get("/");

// ADD product
export const addProduct = (data) => API.post("/add", data);

// UPDATE product
export const updateProduct = (id, data) => API.put(`/${id}`, data);

// DELETE product
export const deleteProduct = (id) => API.delete(`/${id}`);