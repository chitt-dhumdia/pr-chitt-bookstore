import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

// CREATE
export const createBlog = (data) => {
  return API.post("/blogs", data);
};

// READ
export const getBlogs = () => {
  return API.get("/blogs");
};

// DELETE
export const deleteBlog = (id) => {
  return API.delete(`/blogs/${id}`);
};

// UPDATE
export const updateBlog = (id, data) => {
  return API.put(`/blogs/${id}`, data);
};