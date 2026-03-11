import React, { useState, useEffect, useRef } from 'react'

/* ─── CONSTANTS ─────────────────────────────────────────── */
const BOOK_URL = 'https://gmscalp.eu.zenoti.com/webstoreNew/services'

const REVIEWS = [
  { text: "Such a lovely treatment! Luxury Japanese head spa with bouncy blowdry complete indulgence. Gen is fabulous, the salon is chilled and relaxing and you experience total relaxation. The head, chest hand and arm massage absolutely divine, thank you Gen", author: "Jane C", source: "Fresha Review" },
  { text: "I had my first appointment just after new years and it was amazing. I never thought I had a dry scalp after the treatment my hair felt amazing and I got a shampoo and conditioner but before long it was back to what it was before. Had my second treatment a few days ago and found the products I was using (which weren't cheep) wasn't working so purchased the products gm use and I'm amazed the difference in my hair already. On to the next appointment thank you so much for this and my me time in a very relaxing environment. Looking forward to results in the future.", author: "Mel C", source: "Fresha Review" },
  { text: "Such an amazing experience Gen is such a lovely professional. My hair and scalp feels amazing, the most fabulous treatment. Highly recommend!", author: "Jayne Churcher", source: "Fresha Review" },
  { text: "I had an amazing experience for my first time at GM hair for my scalp treatment today. Didn't know what to expect but how amazing. I felt so relaxed and my scalp feels amazing, will definitely be returning. Thank you!", author: "Claire Beagen", source: "Fresha Review" },
  { text: "Such a wonderful experience. I walked in totally stressed and walked out like I was walking on a cloud. My hair also felt amazing. Thank you so much Gen and team!", author: "Nyree N", source: "Fresha Review" },
]

const ORBIT_ICONS = [
  'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Beauty_CMYK_Tan_FINAL.png?v=1744911184&width=2363',
  'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Healing_CMYK_Tan_FINAL.png?v=1744911130&width=2363',
  'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Balance_CMYK_Tan_FINAL.png?v=1744911230&width=2363',
  'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Wellness_CMYK_Tan_FINAL.png?v=1744911083&width=2363',
  'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Balance_CMYK_Lilac_FINAL.png?v=1744911229&width=2363',
  'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Beauty_CMYK_Lilac_FINAL.png?v=1744911184&width=2363',
]

const PRODUCTS = [
  { name: 'Fortifying Shampoo', price: '£33.65', img: 'https://www.gmscalp.co.uk/cdn/shop/files/fortifying_shampoo_390841_250ml_fb85f1d.2x.jpg?v=1746006420&width=708', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-fortifying-shampoo' },
  { name: 'Anti-Grey Elixir', price: '£74.45', img: 'https://www.gmscalp.co.uk/cdn/shop/files/anti_grey_elixir_390819_95ml_e557854.2x.jpg?v=1746787408&width=882', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-anti-grey-elixir' },
  { name: 'Hair & Nail Strengthening Food Supplement', price: '£62.75', img: 'https://www.gmscalp.co.uk/cdn/shop/files/hair_nail_strengthening_food_supplement_384712_60Kapseln_25da5a9.2x.jpg?v=1746349187&width=882', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-hair-nail-strengthening-food-supplement' },
  { name: 'Calming Aroma Complex', price: '£35.00', img: 'https://www.gmscalp.co.uk/cdn/shop/files/calming_aroma_complex_390872_30ml_24672c2.2x.jpg?v=1746348449&width=882', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-calming-aroma-complex' },
  { name: 'Fortifying Aroma Complex', price: '£35.00', img: 'https://www.gmscalp.co.uk/cdn/shop/files/fortifying_aroma_complex_390438_30ml_00af5e3.2x.jpg?v=1746348344&width=882', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-fortifying-aroma-complex' },
  { name: 'Hair Loss Control Scalp Lotion', price: '£47.20', img: 'https://www.gmscalp.co.uk/cdn/shop/files/hairloss_control_scalp_lotion_390838_100ml_a0951b6.2x.jpg?v=1746007565&width=708', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-hairless-control-scalp-lotion' },
  { name: 'Calming Scalp Lotion', price: '£32.75', img: 'https://www.gmscalp.co.uk/cdn/shop/files/calming_scalp_lotion_390447_100ml_3e1afc8.2x.jpg?v=1746007912&width=708', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-calming-scalp-lotion' },
  { name: 'Hair Loss Control Shampoo', price: '£35.45', img: 'https://www.gmscalp.co.uk/cdn/shop/files/hairloss_control_shampoo_390834_250ml_a3909c3.2x.jpg?v=1746007301&width=708', link: 'https://www.gmscalp.co.uk/products/la-biosthetique-hairless-control-shampoo' },
]

const PILLARS = [
  {
    icon: 'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Healing_CMYK_Vermilion_FINAL.png?v=1744911130&width=2363',
    title: 'Healing',
    text: 'True hair healing starts at the scalp. By soothing irritation, repairing the skin barrier, and restoring hydration, we create the foundation for stronger, healthier growth — strand by strand.',
  },
  {
    icon: 'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Wellness_CMYK_Vermilion_FINAL.png?v=1744911085&width=2363',
    title: 'Wellness',
    text: 'Hair wellness is more than just appearance — it\'s a holistic ritual. We care for your scalp, nourish your roots, and support your body\'s natural rhythms for hair that thrives from within.',
  },
  {
    icon: 'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Balance_CMYK_Vermilion_FINAL.png?v=1744911229&width=2363',
    title: 'Balance',
    text: 'A balanced scalp means less oil, fewer flakes, and more harmony. Through targeted care, we restore your scalp\'s pH and microbiome, helping your hair stay fresh, light, and beautifully resilient.',
  },
  {
    icon: 'https://www.gmscalp.co.uk/cdn/shop/files/TBBC_GM_Scalp_Icon_Beauty_CMYK_Vermilion_FINAL.png?v=1744911185&width=2363',
    title: 'Revitalised',
    text: 'Tired, dull hair? Not here. Our revitalising treatments awaken your scalp, boost circulation, and re-energise each follicle, bringing back shine, strength, and that unmistakable feeling of renewal.',
  },
]

const BLOG_POSTS = [
  { title: "Let's Talk Hair Loss: Why Scalp Health Is the Real Secret to Stronger Hair", img: 'https://www.gmscalp.co.uk/cdn/shop/articles/SPA03397.jpg?v=1746766156&width=2138', cat: 'Hair Loss' },
  { title: "The Best Vitamins for Healthy Hair Growth: A Guide by GM Scalp", img: 'https://www.gmscalp.co.uk/cdn/shop/articles/Hair-Health-Blog_94e7aa05-a8fb-40ff-b8a5-75a8dddc7e22.jpg?v=1746964187&width=2304', cat: 'Hair Health' },
  { title: "The Connection Between Stress and Scalp Tension", img: 'https://www.gmscalp.co.uk/cdn/shop/articles/GM_scalp_wand_b1d333c7-1ad1-42c1-92e7-257c9f30941f.jpg?v=1746964204&width=1901', cat: 'Wellness' },
  { title: "Why Regular Hair Washing Matters: More Than Just Clean Hair", img: 'https://www.gmscalp.co.uk/cdn/shop/articles/SPA04200_2f09757d-0528-48ab-b38f-bb168270a04c.jpg?v=1746964221&width=2672', cat: 'Education' },
  { title: "The Japanese Head Spa: Ancient Roots, Modern Ritual", img: 'https://www.gmscalp.co.uk/cdn/shop/articles/SPA03824_f1152523-d36c-4f8a-8d5a-be106ba2e808.jpg?v=1746964236&width=4752', cat: 'Japanese Head Spa' },
]

/* ─── BEFORE/AFTER SLIDER COMPONENT ─────────────────────── */
function BeforeAfterSlider() {
  const containerRef = useRef(null)
  const [position, setPosition] = useState(50)
  const isDragging = useRef(false)

  const getPosition = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    return (x / rect.width) * 100
  }

  const onMouseDown = () => { isDragging.current = true }
  const onMouseMove = (e) => { if (isDragging.current) setPosition(getPosition(e.clientX)) }
  const onMouseUp = () => { isDragging.current = false }
  const onTouchStart = () => { isDragging.current = true }
  const onTouchMove = (e) => { if (isDragging.current) setPosition(getPosition(e.touches[0].clientX)) }
  const onTouchEnd = () => { isDragging.current = false }

  useEffect(() => {
    window.addEventListener('mouseup', onMouseUp)
    window.addEventListener('mousemove', onMouseMove)
    return () => {
      window.removeEventListener('mouseup', onMouseUp)
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <div
      className="before-after-slider"
      ref={containerRef}
      onMouseMove={onMouseMove}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <img
        className="before-img"
        src="https://www.gmscalp.co.uk/cdn/shop/files/ed460e7c-6fb0-4cbd-b88e-621e32ac7738.jpg?v=1770139679&width=1200"
        alt="Before"
      />
      <img
        className="after-img"
        src="https://www.gmscalp.co.uk/cdn/shop/files/Screenshot_2025-05-06_at_5.59.09_PM.png?v=1746547162&width=1198"
        alt="After"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />
      <div
        className="slider-handle"
        style={{ left: `${position}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
      >
        <div className="slider-knob">⟷</div>
      </div>
      <span className="before-label">Before</span>
      <span className="after-label">After</span>
    </div>
  )
}

/* ─── FADE UP HOOK ───────────────────────────────────────── */
function useFadeUp() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

/* ─── ORBIT POSITIONS ────────────────────────────────────── */
const orbitPositions = [
  { top: '0%', left: '50%' },
  { top: '25%', left: '95%' },
  { top: '75%', left: '95%' },
  { top: '100%', left: '50%' },
  { top: '75%', left: '5%' },
  { top: '25%', left: '5%' },
]

/* ─── APP ─────────────────────────────────────────────────── */
export default function App() {
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [reviewIdx, setReviewIdx] = useState(0)

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const introRef = useFadeUp()
  const treatmentRef = useFadeUp()
  const founderRef = useFadeUp()
  const beforeAfterRef = useFadeUp()

  const prevReview = () => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)
  const nextReview = () => setReviewIdx((i) => (i + 1) % REVIEWS.length)

  return (
    <>
      {/* ── ANNOUNCEMENT BAR ── */}
      <div className="announcement-bar">
        We now offer Klarna payment plans on all services. Select Klarna at checkout.
      </div>

      {/* ── NAVIGATION ── */}
      <nav className={`nav has-announcement${navScrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="/" className="nav-logo">
            <img
              src="https://www.gmscalp.co.uk/cdn/shop/files/GM_scalp_Menu_logo.png?v=1746568940&width=1896"
              alt="GM Scalp"
            />
          </a>
          <ul className="nav-links">
            <li><a href="https://www.gmscalp.co.uk/collections/japanese-head-spa">Head Spa Treatments</a></li>
            <li><a href="https://www.gmscalp.co.uk/collections/facial-massage">Facial &amp; Massage</a></li>
            <li><a href="https://www.gmscalp.co.uk/collections/hair-loss-solutions">Hair Loss Solutions</a></li>
            <li><a href="https://www.gmscalp.co.uk/collections/hair-care-products">Hair Care</a></li>
            <li><a href="https://www.gmscalp.co.uk/products/gm-scalp-gift-card">Gift Cards</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href={BOOK_URL} className="nav-cta">Book Now</a></li>
          </ul>
          <button className="nav-mobile-toggle" onClick={() => setMobileNavOpen(true)} aria-label="Open menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── MOBILE NAV OVERLAY ── */}
      <div className={`mobile-nav-overlay${mobileNavOpen ? ' open' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMobileNavOpen(false)}>×</button>
        <ul className="mobile-nav-links">
          {['Head Spa Treatments', 'Facial & Massage', 'Hair Loss Solutions', 'Hair Care', 'Gift Cards', 'Contact'].map((item) => (
            <li key={item}><a href="#" onClick={() => setMobileNavOpen(false)}>{item}</a></li>
          ))}
        </ul>
        <a href={BOOK_URL} className="mobile-nav-book">Book Now</a>
      </div>

      {/* ── HERO ── */}
      <section
        className="hero"
        style={{
          backgroundImage: 'url(https://www.gmscalp.co.uk/cdn/shop/files/GM_Scalp_web_46ff4957-fd96-4dba-90b9-114f31720449.jpg?v=1745840493&width=1891)',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="hero-headline">
            Your Scalp's<br />
            <em>Wellness</em> Starts Here.
          </h1>
          <p className="hero-sub">
            Reconnect with your scalp's natural rhythm by targeting the root cause of hair + scalp issues.
          </p>
          <div className="hero-buttons">
            <a href="https://www.gmscalp.co.uk/collections/japanese-head-spa" className="btn-ghost">
              Japanese Head Spa
            </a>
            <a href="https://www.gmscalp.co.uk/collections/hair-loss-solutions" className="btn-ghost">
              Hair Loss Solutions
            </a>
          </div>
        </div>
        <a href={BOOK_URL} className="hero-book-circle">BOOK NOW</a>
      </section>

      {/* ── INTRO / PHILOSOPHY ── */}
      <section className="section-intro fade-up" ref={introRef}>
        <span className="eyebrow">Our Philosophy</span>
        <h2>Nurture your scalp,<br /><em>calm your mind.</em></h2>
        <p>
          Step into a space of stillness and care, where time slows and the senses soften. Inspired by Japanese wellness traditions, our head spa is a sanctuary for both scalp and soul. Through gentle massage, therapeutic cleansing, and quiet rituals, we invite you to release tension, restore balance, and reconnect — with your roots, your breath, and yourself.
        </p>
        <a href="https://www.gmscalp.co.uk/collections/spa-treatments" className="btn-dark">
          View Japanese Head Spa Treatments
        </a>
      </section>

      {/* ── FEATURED TREATMENT ── */}
      <section className="section-treatment fade-up" ref={treatmentRef}>
        <div className="treatment-images">
          <img
            className="treatment-img-main"
            src="https://www.gmscalp.co.uk/cdn/shop/files/IMG_8746.jpg?v=1772435084&width=1284"
            alt="Reverse Head Spa"
          />
          <img
            className="treatment-img-secondary"
            src="https://www.gmscalp.co.uk/cdn/shop/files/IMG_8745.jpg?v=1772435084&width=1284"
            alt="Hot Stone Ritual"
          />
        </div>
        <div className="treatment-content">
          <p className="treatment-label">Featured Treatment</p>
          <h2>The Reverse Head Spa &amp; Hot Stone Ritual</h2>
          <p className="treatment-price">£120.00</p>
          <p>
            The Reverse Head Spa is a deeply restorative treatment designed to release tension at the base of the skull, neck and upper spine while revitalising the scalp and hair. While traditional Japanese Head Spa treatments are performed face up, this unique experience is delivered in the prone position (face down), allowing for targeted upper cervical release and deeper relaxation through the neck and shoulders.
          </p>
          <ul className="treatment-benefits">
            {[
              'Deep scalp cleansing and detoxification',
              'Improved environment for healthy hair growth',
              'Reduced dryness and product buildup',
              'Enhanced shine and softness',
              'Release of neck and shoulder tension',
              'Deep relaxation and stress relief',
            ].map((b) => <li key={b}>{b}</li>)}
          </ul>
          <a href={BOOK_URL} className="btn-solid">Book Now</a>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="section-reviews">
        <div className="reviews-header">
          <span className="eyebrow" style={{ color: 'var(--sand)' }}>Client Reviews</span>
          <h2>Over 120 <em>Five Star</em> Reviews</h2>
        </div>
        <div className="reviews-orbit-wrap">
          <div className="reviews-orbit">
            <div className="orbit-ring" />
            {ORBIT_ICONS.map((src, i) => (
              <div
                key={i}
                className="orbit-icon"
                style={{
                  top: orbitPositions[i].top,
                  left: orbitPositions[i].left,
                }}
              >
                <img src={src} alt="Brand icon" />
              </div>
            ))}
            <div className="orbit-center">
              <div>
                <div className="orbit-stars">★★★★★</div>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--sand)' }}>
                  5.0 Rating
                </span>
              </div>
            </div>
          </div>

          <div className="reviews-main">
            <div className="review-card-featured">
              <p className="review-text">"{REVIEWS[reviewIdx].text}"</p>
              <p className="review-author">— {REVIEWS[reviewIdx].author}, {REVIEWS[reviewIdx].source}</p>
            </div>
            <div className="reviews-nav">
              <button className="review-nav-btn" onClick={prevReview} aria-label="Previous review">←</button>
              <button className="review-nav-btn" onClick={nextReview} aria-label="Next review">→</button>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES BENTO GRID ── */}
      <section className="section-services">
        <div className="services-header">
          <span className="eyebrow">Our Services</span>
          <h2>Treatments that<br /><em>go deeper.</em></h2>
          <p className="services-tagline">
            Deep cleansing, detoxifying treatments that don't just mask the issue — they fix it.
          </p>
        </div>
        <div className="bento-grid">
          {[
            { label: 'Most Popular', title: 'Japanese Head Spa', img: 'https://www.gmscalp.co.uk/cdn/shop/files/JHS_collection_image.png?v=1745672137&width=500', link: 'https://www.gmscalp.co.uk/collections/japanese-head-spa' },
            { label: 'Diagnose', title: 'Scalp Analysis', img: 'https://www.gmscalp.co.uk/cdn/shop/files/Hair_analysis.png?v=1745782534&width=500', link: 'https://www.gmscalp.co.uk/collections/initial-analysis' },
            { label: 'Advanced', title: 'Scalp Microneedling', img: 'https://www.gmscalp.co.uk/cdn/shop/files/microneedling-2.png?v=1746465812&width=500', link: 'https://www.gmscalp.co.uk/products/scalp-micro-needling-x-3-treatments' },
            { label: 'Solutions', title: 'Hair Loss Solutions', img: 'https://www.gmscalp.co.uk/cdn/shop/files/hairloss.jpg?v=1747040092&width=500', link: 'https://www.gmscalp.co.uk/collections/hair-care-products' },
          ].map((s, i) => (
            <a key={i} href={s.link} className="bento-item">
              <img src={s.img} alt={s.title} />
              <div className="bento-overlay">
                <span className="bento-label">{s.label}</span>
                <span className="bento-title">{s.title}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="services-ctas">
          <a href={BOOK_URL} className="btn-solid">Book an appointment today</a>
          <a href="mailto:bookings@gmscalp.co.uk" className="btn-dark">Chat to our team</a>
        </div>
      </section>

      {/* ── FOUNDER ── */}
      <section className="section-founder fade-up" ref={founderRef}>
        <div className="founder-image-wrap">
          <img
            src="https://www.gmscalp.co.uk/cdn/shop/files/Gen_portrait_3.png?v=1745786152&width=1200"
            alt="Genevie — Founder"
          />
        </div>
        <div className="founder-content">
          <span className="eyebrow">Our Founder</span>
          <h2>Meet <em>Genevie</em> —<br />Founder &amp; Scalp Specialist</h2>
          <p>
            With over 40 years of experience in all aspects of hairdressing across the UK and beyond, Genevie has dedicated her career to transforming not just hair but also helping her clients reclaim their confidence. Throughout her journey, she's had the privilege of witnessing the incredible boost in self-esteem and wellbeing that comes from looking and feeling your best.
          </p>
          <p>
            This passion for meaningful transformation led Genevie to becoming a qualified Scalp Practitioner and to specialise in Hair Loss Solutions and Japanese Head Spa Therapy. Combining technical expertise with a deep-rooted belief in holistic care, she offers her clients professional, personalised, and luxurious services designed to restore both confidence and calm.
          </p>
          <p>
            Genevie's warmth, skill, and compassionate approach create a safe, welcoming space for women from all walks of life. Whether through tailored hair replacement solutions, scalp microneedling, or soothing head spa rituals, she's driven by a simple mission: to help every client reconnect with themselves, nurture their wellbeing, and walk away feeling renewed — inside and out.
          </p>
          <a href={BOOK_URL} className="btn-ghost" style={{ marginTop: '16px', borderColor: 'rgba(200,168,130,0.5)', color: 'var(--cream)' }}>
            Book a Treatment
          </a>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="section-team">
        <span className="eyebrow" style={{ textAlign: 'center', display: 'block', marginBottom: '12px' }}>The Team</span>
        <h2>Meet the <em>specialists</em></h2>
        <div className="team-grid">
          {[
            {
              name: 'Misha',
              role: 'Scalp Practitioner & Hair Stylist',
              img: 'https://www.gmscalp.co.uk/cdn/shop/files/Micha_portrait_4-2.jpg?v=1746463474&width=1200',
              bio: 'With over 15 years of experience in the hair and beauty industry, Misha brings a wealth of expertise, passion, and genuine care to every client she meets. A qualified Scalp Practitioner & Hair Stylist and perfectionist at heart, Misha has spent years working in busy, fast-paced salons. Now part of the GM Scalp team, Misha specialises in Japanese Head Spa treatments and hair styling, combining her technical skills with a holistic, client-focused approach. For Misha, it\'s more than a service — it\'s a moment of calm, care, and connection.',
            },
            {
              name: 'Chloe',
              role: 'Spa Therapist',
              img: 'https://www.gmscalp.co.uk/cdn/shop/files/Chloe_portrait.png?v=1751213931&width=1200',
              bio: 'With a background in spa therapy and a genuine passion for holistic wellness, Chloe brings a nurturing, results-driven approach to every treatment at GM Scalp. "I\'m truly excited for clients to experience the calming power of scalp therapy — where stress melts away, confidence grows, and you leave feeling renewed." Chloe believes when we take care of ourselves, inside and out, we show up as our best selves — and that\'s exactly what she aims to offer each client she meets.',
            },
          ].map((m) => (
            <div key={m.name} className="team-member">
              <div className="team-member-img">
                <img src={m.img} alt={m.name} />
              </div>
              <div className="team-member-info">
                <h3 className="team-member-name">{m.name}</h3>
                <p className="team-member-role">{m.role}</p>
                <p className="team-member-bio">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DUO EXPERIENCE ── */}
      <section className="section-duo">
        <img
          className="section-duo-img"
          src="https://www.gmscalp.co.uk/cdn/shop/files/Image_20250805_071249_581.jpg?v=1754830059&width=1284"
          alt="GM Duo Escape"
        />
        <div className="duo-overlay" />
        <div className="duo-content">
          <div className="duo-text">
            <span className="tag">Most Popular Treatment</span>
            <h2>The GM Duo Escape<br /><em>Japanese Head Spa</em></h2>
            <p className="duo-sub">A luxurious shared experience for two.</p>
            <p className="duo-price">£250.00</p>
            <a href="https://www.gmscalp.co.uk/products/the-gm-duo-escape-japanese-head-spa" className="btn-ghost">
              View Treatment
            </a>
          </div>
        </div>
      </section>

      {/* ── SCALP ANALYSIS ── */}
      <section className="section-analysis">
        <div className="analysis-image">
          <img
            src="https://www.gmscalp.co.uk/cdn/shop/files/Scalp_analysis.jpg?v=1745840493&width=2672"
            alt="Scalp Analysis"
          />
        </div>
        <div className="analysis-content">
          <span className="eyebrow">Diagnosis First</span>
          <h2>Personalised<br /><em>Scalp Diagnosis</em></h2>
          <p>
            Evidence-based care that targets the root causes of scalp irritation, inflammation, and hair loss.
          </p>
          <a href="https://www.gmscalp.co.uk/products/scalp-analysis-treatment-blow-dry" className="btn-dark">
            Book Now
          </a>
        </div>
      </section>

      {/* ── BEFORE & AFTER ── */}
      <section className="section-before-after fade-up" ref={beforeAfterRef}>
        <div className="before-after-inner">
          <div className="before-after-text">
            <span className="eyebrow" style={{ color: 'var(--sand)' }}>Proven Results</span>
            <h2>Scalp<br /><em>Microneedling</em></h2>
            <p>
              Discover the benefits of healthier, fuller-looking hair with our Scalp Microneedling treatment — a professional, non-invasive solution designed to revitalise the scalp and stimulate natural hair growth. Using a specialised microneedling device, ultra-fine needles create controlled micro-channels in the scalp, triggering the body's natural healing response and boosting collagen production. We are seeing amazing results with this treatment.
            </p>
            <a href="https://www.gmscalp.co.uk/products/scalp-micro-needling-x-3-treatments" className="btn-ghost" style={{ borderColor: 'rgba(200,168,130,0.5)', color: 'var(--cream)' }}>
              View Treatment
            </a>
          </div>
          <BeforeAfterSlider />
        </div>
      </section>

      {/* ── BRAND PILLARS MARQUEE ── */}
      <section className="section-marquee">
        <div className="marquee-track">
          {[...PILLARS, ...PILLARS].map((p, i) => (
            <div className="marquee-item" key={i}>
              <img className="marquee-icon" src={p.icon} alt={p.title} />
              <div className="marquee-text">
                <strong>{p.title}</strong>
                {p.text}
              </div>
              <span style={{ color: 'var(--sand)', fontSize: '1.5rem', opacity: 0.3, marginLeft: '20px' }}>◈</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="section-products">
        <div className="products-header">
          <div className="products-header-text">
            <span className="eyebrow">Professional Care</span>
            <h2>LA BIOSTHETIQUE</h2>
            <p>Beautiful hair starts with a healthy scalp. Find your optimal Hair &amp; Scalp Care routine for the healthy scalp and beautiful hair.</p>
          </div>
          <a href="https://www.gmscalp.co.uk/collections/hair-care-products" className="btn-dark" style={{ flexShrink: 0 }}>
            Shop All
          </a>
        </div>
        <div className="products-scroll">
          {PRODUCTS.map((p) => (
            <a key={p.name} href={p.link} className="product-card">
              <div className="product-card-image">
                <img src={p.img} alt={p.name} />
              </div>
              <div className="product-card-info">
                <p className="product-card-name">{p.name}</p>
                <p className="product-card-price">{p.price}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── TREATMENT MENU ── */}
      <section className="section-menu">
        <div className="menu-inner">
          <div className="menu-intro">
            <span className="eyebrow">Services</span>
            <h2>Treatment<br /><em>Menu</em></h2>
          </div>
          <div className="menu-categories">
            <div className="menu-category">
              <h3>Japanese Head Spa</h3>
              {[
                ['The Reverse Head Spa & Hot Stone Ritual', '£120.00'],
                ['GM Silver Japanese Head Spa', '£100.00'],
                ['Signature Head Spa Experience', '£110.00'],
                ['Gold Head Spa Experience', '£120.00'],
                ['Platinum Zen Head Spa Experience', '£160.00'],
                ['The GM Duo Escape Japanese Head Spa', '£250.00'],
                ['The GM Trio Escape Japanese Head Spa', '£375.00'],
                ['GM Silver Japanese Head Spa x 3 Treatments', '£250.00'],
                ['LED Red Light Therapy treatment', '£15.00'],
              ].map(([name, price]) => (
                <div key={name} className="menu-item">
                  <span className="menu-item-name">{name}</span>
                  <span className="menu-item-price">{price}</span>
                </div>
              ))}
            </div>
            <div className="menu-category">
              <h3>Facial &amp; Massage</h3>
              {[
                'Total Reset Experience',
                'Hot Stone Massage',
                'Moor Mud Back Wrap',
                'Back, Neck & Shoulder Massage',
                'Pregnancy Massage',
                'Full Body Swedish Massage',
              ].map((name) => (
                <div key={name} className="menu-item">
                  <span className="menu-item-name">{name}</span>
                  <span className="menu-item-price" style={{ color: 'var(--text-soft)', fontSize: '0.8rem' }}>Enquire</span>
                </div>
              ))}
            </div>
            <div className="menu-category">
              <h3>Hair Loss Solutions</h3>
              {['Hair Loss Solutions (consultation-based)', 'Scalp Microneedling'].map((name) => (
                <div key={name} className="menu-item">
                  <span className="menu-item-name">{name}</span>
                  <span className="menu-item-price" style={{ color: 'var(--text-soft)', fontSize: '0.8rem' }}>Enquire</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── GIFT CARDS ── */}
      <section className="section-gift">
        <div className="gift-image">
          <img
            src="https://www.gmscalp.co.uk/cdn/shop/files/Screenshot2025-05-12at12.40.57PM.png?v=1762634032&width=2070"
            alt="GM Scalp Gift Card"
          />
        </div>
        <div className="gift-content">
          <span className="eyebrow">Give the Gift of Wellness</span>
          <h2>GM Scalp<br /><em>Gift Card</em></h2>
          <p className="gift-tagline">The Gift of Self-Care, Confidence &amp; Calm</p>
          <p>
            Treat someone special to the ultimate indulgence with a GM Scalp Gift Card — the perfect present for any occasion. Redeemable against Japanese Head Spa treatments, professional luxury blow-drys, hair replacement, and our full product range.
          </p>
          <a href="https://www.gmscalp.co.uk/products/gm-scalp-gift-card" className="btn-solid">
            Purchase a Gift Card
          </a>
        </div>
      </section>

      {/* ── INSTAGRAM ── */}
      <section className="section-instagram">
        <span className="eyebrow">Follow Along</span>
        <h2>See it, <em>feel it,</em> book it.</h2>
        <p>
          Step into a space of stillness and care, where time slows and the senses soften.
        </p>
        <a href="https://www.instagram.com/gmhairscalp_cardiff/" className="btn-dark">
          Join our community on Instagram
        </a>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="section-newsletter">
        <span className="eyebrow">VIP Letter</span>
        <h2>Let's Stay <em>in Touch!</em></h2>
        <p>
          Sign up for our monthly VIP letter — packed with exclusive offers, last-minute booking spots, and hair &amp; scalp goodness. Just once a month, promise. Good vibes, great offers, no spam.
        </p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Your email address" />
          <button type="submit">Subscribe</button>
        </form>
      </section>

      {/* ── BLOG ── */}
      <section className="section-blog">
        <span className="eyebrow">From the Journal</span>
        <h2>Scalp &amp; Hair<br /><em>Wisdom</em></h2>
        <div className="blog-scroll">
          {BLOG_POSTS.map((post) => (
            <div key={post.title} className="blog-card">
              <div className="blog-card-image">
                <img src={post.img} alt={post.title} />
              </div>
              <p className="blog-card-category">{post.cat}</p>
              <p className="blog-card-title">{post.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer" id="contact">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src="https://www.gmscalp.co.uk/cdn/shop/files/Footer_logo_v3.png?v=1745765763&width=2400"
              alt="GM Scalp"
            />
            <p>
              At GM Scalp, we specialise in holistic scalp and hair care with a focus on wellness, relaxation, and results. From luxurious Japanese Head Spa experiences to precision haircuts, scalp microneedling, and personalised hair loss solutions — we're here to help you feel confident from the scalp up.
            </p>
            <p className="footer-tagline">Your scalp's new sanctuary. Your hair's new best friend.</p>
          </div>
          <div className="footer-col">
            <h4>Treatments</h4>
            <ul>
              {['Head Spa Treatments', 'Facial & Massage', 'Hair Loss Solutions', 'Hair Care Services', 'Gift Cards'].map((item) => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <p className="footer-contact-item">Global Link, Dunleavy Dr,<br />Cardiff, CF11 0SN</p>
            <p className="footer-contact-item"><a href="tel:02920034930">02920 034 930</a></p>
            <p className="footer-contact-item"><a href="mailto:bookings@gmscalp.co.uk">bookings@gmscalp.co.uk</a></p>
            <p className="footer-contact-item"><a href="https://www.instagram.com/gmhairscalp_cardiff/">@gmhairscalp_cardiff</a></p>
          </div>
          <div className="footer-col">
            <h4>Book</h4>
            <a href={BOOK_URL} className="btn-solid" style={{ marginBottom: '16px', display: 'inline-flex' }}>Book Now</a>
            <ul style={{ marginTop: '16px' }}>
              {['Booking Terms', 'Refund Policy', 'Privacy Policy'].map((item) => (
                <li key={item}><a href="#">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-legal">
            {['Website Terms & Conditions', 'Instagram Competition Terms', 'Privacy Policy'].map((item) => (
              <a key={item} href="#">{item}</a>
            ))}
          </div>
          <p className="footer-copyright">© 2025 GM Scalp. All rights reserved.</p>
        </div>
      </footer>

      {/* ── MOBILE BOTTOM NAV ── */}
      <nav className="mobile-bottom-nav">
        <div className="bottom-nav-inner">
          <a href="/" className="bottom-nav-item">
            <span className="bottom-nav-icon">⌂</span>
            <span>Home</span>
          </a>
          <a href="https://www.gmscalp.co.uk/collections/japanese-head-spa" className="bottom-nav-item">
            <span className="bottom-nav-icon">✦</span>
            <span>Treatments</span>
          </a>
          <a href={BOOK_URL} className="bottom-nav-item book-center">
            <span>Book Now</span>
          </a>
          <a href="https://www.gmscalp.co.uk/collections/hair-care-products" className="bottom-nav-item">
            <span className="bottom-nav-icon">◈</span>
            <span>Shop</span>
          </a>
          <a href="#contact" className="bottom-nav-item">
            <span className="bottom-nav-icon">✉</span>
            <span>Contact</span>
          </a>
        </div>
      </nav>
    </>
  )
}
