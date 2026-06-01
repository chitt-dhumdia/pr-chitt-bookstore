import React,{useState, useEffect} from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { Route, Routes } from 'react-router-dom'
import Add_Blogs from "./pages/Add_Blogs";
import {
  createBlog,
  getBlogs,
  deleteBlog,
  updateBlog
} from "./services/api";
import View_Blogs from "./pages/View_Blogs";

const App = () => {

  const [blog, setBlog] = useState({
    title: "",
    description: "",
    category: "",
    author: "",
    image: "",
    date: ""
  });

  const [list, setList] = useState([]);
  const [editId, setEditID] = useState(null);

  // INPUT CHANGE
  const handleChange = (e) => {

    const { name, value } = e.target;

    setBlog({
      ...blog,
      [name]: value
    });

  };

  // FETCH BLOGS
  const fetchBlogs = async () => {

    try {

      const res = await getBlogs();

      setList(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  // CREATE + UPDATE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      // CREATE
      if (editId == null) {

        await createBlog(blog);

        alert("Blog Added Successfully!");

      }

      // UPDATE
      else {

        await updateBlog(editId, blog);

        alert("Blog Updated Successfully!");

      }

      // REFRESH BLOGS
      fetchBlogs();

      // RESET FORM
      setBlog({
        title: "",
        description: "",
        category: "",
        author: "",
        image: "",
        date: ""
      });

      setEditID(null);

    } catch (error) {

      console.log(error);

      alert("Something went wrong!");

    }

  };

  // DELETE BLOG
  const handleDelete = async (id) => {

    try {

      await deleteBlog(id);

      fetchBlogs();

    } catch (error) {

      console.log(error);

    }

  };

  // EDIT BLOG
 const handleEdit = (data) => {

  navigate("/Add_Blogs", {
    state: data
  });

};

  const navigate = useNavigate();

  // LOAD BLOGS
  useEffect(() => {

    fetchBlogs();

  }, []);
  

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<HeroSection
        
         list={list}
         
        />}/>
        <Route path='/Add_Blogs' element={<Add_Blogs
  handleChange={handleChange}
  handleSubmit={handleSubmit}
  blog={blog}
  editId={editId}
  setBlog={setBlog}
  setEditID={setEditID}
/>}/>

        <Route path='/View_Blogs' element={<View_Blogs
          list={list}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />}
        />
      </Routes>
    </>
  );
};

export default App;