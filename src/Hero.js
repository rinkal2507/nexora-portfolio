import { Link } from 'react-router-dom'
import React from 'react'

export default function Hero() {
  return (
    <section className='hero' id='home'>

      <div className='hero-content'>
        <p className='tagline'>WELCOME TO AVIORA</p>

        <h1>
          We build digital<span> Experiences</span>
        </h1>

        <p>
          We help businesses grow with creative ideas,
          modern technology and innovative solutions.
        </p>

      <Link to="/register" className="hero-btn">
  Explore Our Services
</Link>
      </div>

      <div className='hero-img'>

        <div className='image-one'>
          <img
            src="https://wallpaperaccess.com/full/656665.jpg"
            alt="Creative workspace"
             loading="eager"
             fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className='image-two'>
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800"
            alt="Creative team collaboration"
             loading="lazy"
            decoding="async"
          />
        </div>

        <div className='image-three'>
          <img
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
            alt="Modern office"
            loading="lazy"
            decoding="async"
          />
        </div>

      </div>

    </section>
  )
}
