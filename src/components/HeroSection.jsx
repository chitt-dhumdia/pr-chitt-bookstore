import React, { useEffect, useRef } from 'react'
import './HeroSection.css'
import AOS from 'aos';
import 'aos/dist/aos.css';


const HeroSection = ({ list, handleDelete, handleEdit }) => {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => cardsRef.current.forEach((card) => { if (card) observer.unobserve(card) })
  }, [])

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true
    });
  }, []);

  return (
      <section className="hero">
        <div className="hero-noise" />
        <div className="hero-grid-lines" aria-hidden="true" />

        <div className="hero-inner"  >
          <div className="hero-kicker" data-aos="fade-up"
     data-aos-duration="2000"  
     data-aos-delay="400">
            <span className="kicker-dot" />
            Independent Thinking Since 2021
          </div>

          <h1 className="hero-headline" >
            <span className="line line-1" data-aos="zoom-in-right"  
     data-aos-delay="400">Ideas Worth</span>
            <span className="line line-2" data-aos="zoom-in-right" data-aos-delay="600">Reading<span className="period">.</span></span>
          </h1>

          <p className="hero-sub" data-aos="zoom-in-right"data-aos-duration="2000"  
     data-aos-delay="400">
            Essays, dispatches &amp; deep dives on design, technology, and the
            culture that connects them — written by humans, for humans.
          </p>

          <div className="hero-cta-row" data-aos="zoom-in-right"data-aos-duration="2000" 
     data-aos-delay="400">
            <a href="#latest" className="btn-main">
              Start Reading
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#" className="btn-ghost">See All Topics ↗</a>
          </div>

          <div className="hero-meta-row">
            <div className="meta-pill" data-aos="fade-up"
     data-aos-anchor-placement="top-bottom" data-aos-duration="2000"  
     data-aos-delay="400">
              <span className="meta-num">240+</span>
              <span className="meta-label">Articles</span>
            </div>
            <div className="meta-divider" />
            <div className="meta-pill" data-aos="fade-up"
     data-aos-anchor-placement="top-bottom" data-aos-duration="2000"  
     data-aos-delay="400">
              <span className="meta-num">18k</span>
              <span className="meta-label">Readers</span>
            </div>
            <div className="meta-divider" />
            <div className="meta-pill"data-aos="fade-up"
     data-aos-anchor-placement="top-bottom" data-aos-duration="2000"  
     data-aos-delay="400">
              <span className="meta-num">Weekly</span>
              <span className="meta-label">New Posts</span>
            </div>
          </div>
        </div>
        <div className="hero-featured" data-aos="fade-up-left" data-aos-duration="2000" 
     data-aos-delay="400">
          <div className="featured-label">Featured</div>
          <div className="featured-tag">Philosophy</div>
          <h2 className="featured-title">
            What Does It Mean to Think for Yourself in an Age of Algorithms?
          </h2>
          <div className="featured-byline">
            <span className="featured-author-avatar">SR</span>
            <div>
              <div className="featured-author">Sasha Reeves</div>
              <div className="featured-date">May 12, 2026 · 12 min read</div>
            </div>
          </div>
          <div className="featured-cta">Read Essay →</div>
        </div>
      </section>
      <section className="latest-section" id="latest">
        <div className="latest-header">
          <div className="latest-eyebrow">Latest Posts</div>
          <h2 className="latest-title">
            Fresh from the <em>desk</em>
          </h2>
          <a href="#" className="view-all-link">View all →</a>
        </div>

        <div className='container'>
          <div className='row justify-content-center'>
            
           

  {list.slice(0,3).map((item) => (

    <div className='col-3'>
    <div className="blogs-grid"> 
    <div className="blog-card" data-aos="fade-up" key={item.id}>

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

        {/* <div className="actions">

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

        </div> */}

      </div>

    </div>
    </div>
          </div>

  ))}

</div>

            
        </div>
      </section>
    </>
  )
}

export default HeroSection
