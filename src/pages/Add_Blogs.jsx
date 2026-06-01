import React, { useEffect, useState } from 'react'
import { useLocation } from "react-router-dom";

import "./Add_Blogs.css"



const Add_Blogs = ({
  handleChange,
  handleSubmit,
  blog,
  editId,
  setBlog,
  setEditID
}) => {

  
  const location = useLocation();
  useEffect(() => {

  if(location.state){

    setBlog(location.state);

    setEditID(location.state.id);

  }

}, []);
  return (
    <>

      <div className="form-page">

        <div className="blog-form-box">

          <h2 className="form-title">

            {
              editId == null ? "ADD BLOG" : "UPDATE BLOG"
            }

          </h2>

          <form onSubmit={handleSubmit}>

            {/* TITLE */}
            <div className="mb-4">

              <label className="form-label">
                Blog Title
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter blog title"
                name="title"
                value={blog.title}
                onChange={handleChange}
              />

            </div>

            {/* DESCRIPTION */}
            <div className="mb-4">

              <label className="form-label">
                Description
              </label>

              <textarea
                rows={5}
                className="form-control"
                placeholder="Write blog description..."
                name="description"
                value={blog.description}
                onChange={handleChange}
              />

            </div>

            {/* CATEGORY */}
            <div className="mb-4">

              <label className="form-label">
                Category
              </label>

              <select
                className="form-select"
                name="category"
                value={blog.category}
                onChange={handleChange}
              >

                <option value="">
                  Select Category
                </option>

                <option>
                  Technology
                </option>

                <option>
                  Programming
                </option>

                <option>
                  Design
                </option>

                <option>
                  Business
                </option>

                <option>
                  Gaming
                </option>

              </select>

            </div>

            {/* AUTHOR */}
            <div className="mb-4">

              <label className="form-label">
                Author
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter author name"
                name="author"
                value={blog.author}
                onChange={handleChange}
              />

            </div>

            {/* IMAGE URL */}
            <div className="mb-4">

              <label className="form-label">
                Image URL
              </label>

              <input
                type="url"
                className="form-control"
                placeholder="Enter image URL"
                name="image"
                value={blog.image}
                onChange={handleChange}
              />

            </div>

            {/* DATE */}
            <div className="mb-4">

              <label className="form-label">
                Publish Date
              </label>

              <input
                type="date"
                className="form-control"
                name="date"
                value={blog.date}
                onChange={handleChange}
              />

            </div>

            {/* BUTTON */}
            <button className="btn-custom">

              {
                editId == null
                  ? "Publish Blog"
                  : "Update Blog"
              }

            </button>

          </form>

        </div>

      </div>

    </>
  )
}

export default Add_Blogs