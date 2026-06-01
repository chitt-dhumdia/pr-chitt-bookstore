import React from 'react'
import "./View_Blogs.css"

import AOS from 'aos';
import 'aos/dist/aos.css';

const View_Blogs = ({ list, handleDelete, handleEdit }) => {
  return (
    <>

        <div className='container'>
          <div className='row'>
            
            

  {list.map((item) => (
    <div className='col-4'>
              <div className="blogs-grid">

    <div className="blog-card " data-aos="fade-up" key={item.id}>

      <div className="img-box">

        <img
          src={item.image}
          alt={item.title}
          className="card-img"
        />

        <span className="category">
          {item.category}
        </span>

      </div>

      <div className="card-body">

        <h2 className="card-title">
          {item.title}
        </h2>

        <p className="card-desc">
          {item.description}
        </p>

        <div className="divider" />

        <div className="meta">

          <div className="author-row">

            <div className="avatar">
              {item.author.charAt(0)}
            </div>

            <div>
              <span className="author-name">
               {item.author}
              </span>

              <span className="pub-date">
                {item.date}
              </span>
            </div>

          </div>

          

        </div>

        <div className="actions">

          <button className="btn btn-like">
            ♡ Like
          </button>

          <button
            className="btn btn-edit"
            onClick={() => handleEdit(item)}
          >
            ✎ Edit
          </button>

          <button
            className="btn btn-delete"
            onClick={() => handleDelete(item.id)}
          >
            🗑 Delete
          </button>

        </div>

      </div>

    </div>
    </div>
          </div>

  ))}

</div>

            
        </div>
      
    </>
  )
}

export default View_Blogs
