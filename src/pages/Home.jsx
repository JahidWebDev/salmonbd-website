import React, { useState, useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap' // npm install gsap

// 👉 hero-1.jpg ও hero-2.jpg ফাইল public/ ফোল্ডারে আছে, তাই path শুরু হয় / দিয়ে
const slides = [
  {
    id: 1,
    eyebrow: 'GREENMART SALE',
    title: ['Farm Fresh ', 'Vegetables & Food', ' 100% Organic.'],
    text: ['Aliquam porttitor felis a rutrum feugiat.', 'Sed at bibendum leo ipsum.'],
    cta: 'Shop Now',
    image: '/hero-1.jpg',
  },
  {
    id: 2,
    eyebrow: 'GREENMART DEAL',
    title: ['Fresh ', 'Fruits & Dairy', ' Every Day.'],
    text: ['Aliquam porttitor felis a rutrum feugiat.', 'Sed at bibendum leo ipsum.'],
    cta: 'Shop Now',
    image: '/hero-2.jpg',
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
    name: 'Fruit',
    count: 21,
    slug: 'fruit',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M32 22c-5-4-16-3-18 9-2 12 6 24 14 24 3 0 3-1 4-1s1 1 4 1c8 0 16-12 14-24-2-12-13-13-18-9z" />
        <path d="M32 22c0-5 2-9 6-11M34 14c4-4 9-3 11-2-1 4-5 7-11 7" />
      </svg>
    ),
  },
  {
    name: 'Vegetables',
    count: 18,
    slug: 'vegetables',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M32 56V30M32 44c-8 0-14-6-14-14M32 36c6 0 11-4 12-10M20 22c-6-2-8-8-4-12 5 1 8 4 8 8 2-6 8-8 12-4 3 4 1 9-3 11 6 0 10 5 7 10-2 4-7 4-10 2" />
      </svg>
    ),
  },
  {
    name: 'Meat & Poultry',
    count: 17,
    slug: 'meat-poultry',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M12 38c-4-12 4-24 18-26 14-2 24 6 24 18 0 12-12 22-26 20-8-1-14-6-16-12z" />
        <circle cx="34" cy="30" r="8" />
        <path d="M10 46c4 8 14 12 24 10" />
      </svg>
    ),
  },
  {
    name: 'Fish & Seafood',
    count: 10,
    slug: 'fish-seafood',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M10 28l8-8 14-4 8-8 4 8 10 4-4 12-10 10-8 8-12-2z" />
        <path d="M16 36c4 0 8 2 10 6M16 42c3 0 6 1 8 4M16 48c2 0 4 1 5 3" />
        <circle cx="42" cy="26" r="1.5" fill="#fff" />
      </svg>
    ),
  },
  {
    name: 'Dairy & Eggs',
    count: 10,
    slug: 'dairy-eggs',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M8 40c0-8 8-12 14-12s10 4 10 10-4 12-12 12-12-4-12-10z" />
        <path d="M36 44c8 4 18-2 18-14 0-10-6-18-12-16-8 3-8 10-8 16" />
        <circle cx="20" cy="40" r="1.5" fill="#fff" />
      </svg>
    ),
  },
  {
    name: 'Milk & Drinks',
    count: 12,
    slug: 'milk-drinks',
    icon: (
      <svg viewBox="0 0 64 64" width="56" height="56" {...stroke}>
        <path d="M20 22h24v34H20zM20 22l4-8h16l4 8M20 22l12-6 12 6" />
        <circle cx="32" cy="34" r="4" />
        <path d="M24 46h16M24 51h16" />
      </svg>
    ),
  },
]

const Home = () => {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)
  const root = useRef(null)
  const prevSlide = useRef(null)
  const total = slides.length

  const goTo = (i) => setCurrent((i + total) % total)
  const next = () => goTo(current + 1)
  const prev = () => goTo(current - 1)

  // auto-play: manual click করলে timer নতুন করে শুরু হয়, hover করলে থামে
  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setCurrent((c) => (c + 1) % total), 4000)
    return () => clearTimeout(t)
  }, [current, paused, total])

  // GSAP: পেজ খুললে ও slide বদলালে লেখা এনিমেশন
  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gm-slide').forEach((el, i) => {
        const items = el.querySelectorAll('.gm-item')
        if (i === current) {
          if (reduce) return
          gsap.fromTo(
            items,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              stagger: 0.14,
              delay: prevSlide.current === null ? 0.3 : 0.4, // প্রথমবার দ্রুত, পরে fade হওয়ার পর
              overwrite: true,
            }
          )
        } else {
          gsap.to(items, { opacity: 0, duration: 0.35, overwrite: true })
        }
      })
    }, root)
    prevSlide.current = current
    return () => ctx.revert()
  }, [current])

  // GSAP: পেজ খুললে category গুলো এক এক করে আসবে
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.gm-cat', {
        opacity: 0,
        y: 30,
        scale: 0.8,
        duration: 0.7,
        ease: 'back.out(1.6)',
        stagger: 0.1,
        delay: 0.7,
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // touch swipe
  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const diff = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(diff) > 50) (diff < 0 ? next : prev)()
    touchX.current = null
  }

  return (
    <div className="gm" ref={root}>
      <style>{css}</style>

      {/* HERO SLIDER */}
      <section
        className="gm-hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="gm-track">
          {slides.map((s, i) => (
            <div
              className={`gm-slide ${i === current ? 'is-active' : ''}`}
              key={s.id}
              aria-hidden={i !== current}
              style={{ backgroundImage: `url(${s.image})` }}
            >
              <div className="gm-hero-inner">
                <div className="gm-hero-text">
                  <span className="gm-eyebrow gm-item">{s.eyebrow}</span>
                  <h1 className="gm-item">
                    {s.title[0]}
                    <b>{s.title[1]}</b>
                    {s.title[2]}
                  </h1>
                  <p className="gm-item">
                    {s.text[0]}
                    <br />
                    {s.text[1]}
                  </p>
                  <a href="#shop" className="gm-btn gm-item" tabIndex={i === current ? 0 : -1}>
                    {s.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="gm-arrow gm-arrow-left" onClick={prev} aria-label="Previous slide">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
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
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="gm-cats">
        {categories.map((c) => (
          <a href={`/product-category/${c.slug}`} className="gm-cat" key={c.slug}>
            <span className="gm-cat-circle">{c.icon}</span>
            <span className="gm-cat-name">{c.name}</span>
            <span className="gm-cat-count">{c.count} items</span>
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
}
/* fade: সব slide একই জায়গায় থাকে */
.gm-track {
  display: grid;
  grid-template-columns: 100%;
  width: 100%;
  min-height: 560px;
}
.gm-slide {
  grid-area: 1 / 1;
  opacity: 0;
  visibility: hidden;
  transition: opacity .6s ease, visibility .6s;
  min-height: 560px;
  display: flex;
  align-items: center;
  background-color: #f6f6f6;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: left center;
}
.gm-slide.is-active { opacity: 1; visibility: visible; }

.gm-hero-inner {
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
}

/* লেখা ডান পাশে — ছবির খালি অংশে */
.gm-hero-text {
  margin-left: 53.5%;
  max-width: 440px;
}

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
  transition: background .2s, box-shadow .2s;
}
.gm-arrow:hover { background: #00a651; }
.gm-arrow:hover svg { stroke: #fff; }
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
  background: #dcdcdc; cursor: pointer;
  transition: background .3s, width .3s;
}
.gm-dots button.active { background: #00a651; width: 22px; border-radius: 8px; }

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
  transition: transform .25s;
}
.gm-cat:hover .gm-cat-circle { transform: translateY(-4px); }
.gm-cat { gap: 6px; }
.gm-cat-circle { margin-bottom: 8px; }
.gm-cat-name { font-size: 15px; font-weight: 600; }
.gm-cat-count { font-size: 13px; color: #777; }

/* responsive */
@media (max-width: 1100px) {
  .gm-hero-text { margin-left: 50%; padding-right: 70px; }
  .gm-hero-text h1 { font-size: 32px; }
  .gm-arrow-left { left: 12px; }
  .gm-arrow-right { right: 12px; }
}
@media (max-width: 800px) {
  .gm-track, .gm-slide, .gm-hero { min-height: 520px; }
  .gm-slide {
    align-items: flex-end;
    background-size: auto 60%;
    background-position: center top;
    padding-bottom: 60px;
  }
  .gm-hero-text { margin: 0 auto; padding: 0 24px; text-align: center; }
  .gm-hero-text h1 { font-size: 28px; margin-left: auto; margin-right: auto; }
  .gm-hero-text p { margin-bottom: 22px; }
  .gm-arrow { display: none; }
  .gm-cats { gap: 30px; }
  .gm-cat-circle { width: 96px; height: 96px; }
}
@media (prefers-reduced-motion: reduce) {
  .gm-slide, .gm-cat-circle { transition: none; }
}
`

export default Home