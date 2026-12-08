import React, { useState, useEffect } from 'react'

// 👉 Replace these with your own images (put them in /public/images)
const slides = [
  {
    id: 1,
    eyebrow: 'GREENMART SALE',
    title: ['Farm Fresh ', 'Vegetables & Food', ' 100% Organic.'],
    text: ['Aliquam porttitor felis a rutrum feugiat.', 'Sed at bibendum leo ipsum.'],
    cta: 'Shop Now',
    image: '/images/hero-1.png',
  },
  {
    id: 2,
    eyebrow: 'GREENMART DEAL',
    title: ['Fresh ', 'Fruits & Dairy', ' Every Day.'],
    text: ['Aliquam porttitor felis a rutrum feugiat.', 'Sed at bibendum leo ipsum.'],
    cta: 'Shop Now',
    image: '/images/hero-2.png',
  },
]

const stroke = {
  fill: 'none',
  stroke: '#fff',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const categories = [
  {
    name: 'Fruits',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M32 22c-5-4-16-3-18 9-2 12 6 24 14 24 3 0 3-1 4-1s1 1 4 1c8 0 16-12 14-24-2-12-13-13-18-9z" />
        <path d="M32 22c0-5 2-9 6-11M34 14c4-4 9-3 11-2-1 4-5 7-11 7" />
      </svg>
    ),
  },
  {
    name: 'Vegetables',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M32 56V30M32 44c-8 0-14-6-14-14M32 36c6 0 11-4 12-10M20 22c-6-2-8-8-4-12 5 1 8 4 8 8 2-6 8-8 12-4 3 4 1 9-3 11 6 0 10 5 7 10-2 4-7 4-10 2" />
      </svg>
    ),
  },
  {
    name: 'Meat',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M12 38c-4-12 4-24 18-26 14-2 24 6 24 18 0 12-12 22-26 20-8-1-14-6-16-12z" />
        <circle cx="34" cy="30" r="8" />
        <path d="M10 46c4 8 14 12 24 10" />
      </svg>
    ),
  },
  {
    name: 'Fish',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M10 28l8-8 14-4 8-8 4 8 10 4-4 12-10 10-8 8-12-2z" />
        <path d="M16 36c4 0 8 2 10 6M16 42c3 0 6 1 8 4M16 48c2 0 4 1 5 3" />
        <circle cx="42" cy="26" r="1.5" fill="#fff" />
      </svg>
    ),
  },
  {
    name: 'Potatoes',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M8 40c0-8 8-12 14-12s10 4 10 10-4 12-12 12-12-4-12-10z" />
        <path d="M36 44c8 4 18-2 18-14 0-10-6-18-12-16-8 3-8 10-8 16" />
        <circle cx="20" cy="40" r="1.5" fill="#fff" />
      </svg>
    ),
  },
  {
    name: 'Dairy',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M20 22h24v34H20zM20 22l4-8h16l4 8M20 22l12-6 12 6" />
        <circle cx="32" cy="34" r="4" />
        <path d="M24 46h16M24 51h16" />
      </svg>
    ),
  },
]

const Homepage = () => {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % slides.length)
  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length)

  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [])

  const slide = slides[current]

  return (
    <div className="gm">
      <style>{css}</style>

      {/* HERO SLIDER */}
      <section className="gm-hero">
        <button className="gm-arrow gm-arrow-left" onClick={prev} aria-label="Previous slide">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="gm-hero-inner" key={slide.id}>
          <div className="gm-hero-img">
            <img src={slide.image} alt="Fresh groceries" />
          </div>

          <div className="gm-hero-text">
            <span className="gm-eyebrow">{slide.eyebrow}</span>
            <h1>
              {slide.title[0]}
              <b>{slide.title[1]}</b>
              {slide.title[2]}
            </h1>
            <p>
              {slide.text[0]}
              <br />
              {slide.text[1]}
            </p>
            <a href="#shop" className="gm-btn">
              {slide.cta}
            </a>
          </div>
        </div>

        <button className="gm-arrow gm-arrow-right" onClick={next} aria-label="Next slide">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        <div className="gm-dots">
          {slides.map((s, i) => (
            <button
              key={s.id}
              className={i === current ? 'active' : ''}
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="gm-cats">
        {categories.map((c) => (
          <a href="#shop" className="gm-cat" key={c.name}>
            <span className="gm-cat-circle">{c.icon}</span>
            <span className="gm-cat-name">{c.name}</span>
          </a>
        ))}
      </section>
    </div>
  )
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700&display=swap');

.gm { font-family: 'Public Sans', Arial, sans-serif; color: #222; background: #fff; }
.gm * { box-sizing: border-box; }

/* hero */
.gm-hero {
  position: relative;
  min-height: 560px;
  background: #f6f6f6;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gm-hero::before, .gm-hero::after {
  content: '';
  position: absolute;
  width: 520px; height: 520px;
  border: 2px solid #fff;
  border-radius: 46% 54% 60% 40% / 50% 40% 60% 50%;
  opacity: .8;
  pointer-events: none;
}
.gm-hero::before { top: -260px; left: -140px; }
.gm-hero::after  { bottom: -300px; right: -120px; }

.gm-hero-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1320px;
  display: flex;
  align-items: center;
  gap: 60px;
  padding: 0 80px;
  animation: gmFade .6s ease;
}
@keyframes gmFade { from { opacity: 0; } to { opacity: 1; } }

.gm-hero-img { flex: 1 1 55%; display: flex; justify-content: center; }
.gm-hero-img img { max-width: 100%; max-height: 560px; object-fit: contain; }

.gm-hero-text { flex: 1 1 45%; }
.gm-eyebrow { color: #c8102e; font-size: 14px; font-weight: 600; letter-spacing: .2px; }
.gm-hero-text h1 {
  margin: 14px 0 22px;
  font-size: 40px;
  line-height: 1.22;
  font-weight: 400;
  letter-spacing: -1px;
  max-width: 430px;
}
.gm-hero-text h1 b { color: #00a651; font-weight: 700; }
.gm-hero-text p { margin: 0 0 34px; font-size: 15px; line-height: 1.6; color: #333; }

.gm-btn {
  display: inline-block;
  background: #fdb73a;
  color: #222;
  font-weight: 700;
  font-size: 15px;
  padding: 12px 20px;
  border-radius: 4px;
  text-decoration: none;
  transition: background .2s;
}
.gm-btn:hover { background: #f5a31a; }

/* arrows */
.gm-arrow {
  position: absolute;
  top: 50%;
  z-index: 3;
  transform: translateY(-50%);
  width: 48px; height: 48px;
  border-radius: 50%;
  border: 0;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,.18);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
}
.gm-arrow-left  { left: 14%; }
.gm-arrow-right { right: 14%; }
.gm-arrow:focus-visible, .gm-dots button:focus-visible, .gm-btn:focus-visible {
  outline: 3px solid #00a651; outline-offset: 2px;
}

/* dots */
.gm-dots {
  position: absolute;
  bottom: 30px; left: 50%;
  transform: translateX(-50%);
  display: flex; gap: 10px;
  z-index: 3;
}
.gm-dots button {
  width: 8px; height: 8px;
  padding: 0; border: 0; border-radius: 50%;
  background: #e4e4e4; cursor: pointer;
}
.gm-dots button.active { background: #00a651; }

/* categories */
.gm-cats {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 75px;
  padding: 66px 20px 60px;
}
.gm-cat { display: flex; flex-direction: column; align-items: center; gap: 14px; text-decoration: none; color: #222; }
.gm-cat-circle {
  width: 120px; height: 120px;
  border-radius: 50%;
  background: #00a651;
  display: flex; align-items: center; justify-content: center;
  transition: transform .2s;
}
.gm-cat:hover .gm-cat-circle { transform: translateY(-4px); }
.gm-cat-name { font-size: 15px; font-weight: 600; }

/* responsive */
@media (max-width: 1100px) {
  .gm-hero-inner { padding: 0 70px; gap: 30px; }
  .gm-arrow-left { left: 12px; }
  .gm-arrow-right { right: 12px; }
}
@media (max-width: 800px) {
  .gm-hero { min-height: auto; padding: 40px 0 70px; }
  .gm-hero-inner { flex-direction: column; padding: 0 24px; text-align: center; }
  .gm-hero-text h1 { font-size: 30px; margin-left: auto; margin-right: auto; }
  .gm-arrow { display: none; }
  .gm-cats { gap: 30px; }
  .gm-cat-circle { width: 96px; height: 96px; }
}
@media (prefers-reduced-motion: reduce) {
  .gm-hero-inner { animation: none; }
  .gm-cat-circle { transition: none; }
}
`

export default Homepage
