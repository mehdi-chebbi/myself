'use client';

import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Share2, Link2, Coffee, BookOpen, HomeIcon, Star } from 'lucide-react';
import { shopConfig, type MenuItem } from '@/config/shop-config';

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activeFilter, setActiveFilter] = useState(shopConfig.ui.defaultMenuCategory);
  const [activeTab, setActiveTab] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const {
    name,
    tagline,
    description,
    secondaryDescription,
    arabicSlogan,
    locations,
    contact,
    menuCategories,
    menuItems,
    images,
    colors,
    ui,
    heroRingText,
  } = shopConfig;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const filtered = activeFilter === 'all' ? menuItems : menuItems.filter((i: MenuItem) => i.category === activeFilter);

  const scrollTo = (id: string, tab: string) => {
    setActiveTab(tab);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", background: colors.background, color: colors.text, minHeight: '100vh', overflowX: 'hidden' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
        body { overflow-x: hidden; }
        .sans { font-family: 'Montserrat', sans-serif; }
        .arabic { font-family: 'Amiri', 'Traditional Arabic', serif; }

        /* Cosmic Background Elements */
        .cosmic-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.35;
          pointer-events: none;
          animation: float 25s infinite ease-in-out alternate;
        }
        .orb-1 { width: 700px; height: 700px; background: radial-gradient(circle, ${colors.primary}40, transparent 60%); top: -250px; left: -200px; }
        .orb-2 { width: 500px; height: 500px; background: radial-gradient(circle, ${colors.primary}25, transparent 60%); bottom: 5%; right: -150px; animation-delay: -8s; }
        
        @keyframes float {
          0% { transform: translate(0, 0) scale(1) rotate(0deg); }
          100% { transform: translate(40px, 60px) scale(1.1) rotate(10deg); }
        }

        /* Glitter Stars Effect */
        .star-layer {
          position: absolute; inset: 0; pointer-events: none;
          background-image: 
            radial-gradient(1px 1px at 20px 30px, rgba(255,255,255,0.9), transparent),
            radial-gradient(1.5px 1.5px at 40px 70px, rgba(255,255,255,0.5), transparent),
            radial-gradient(1px 1px at 90px 40px, rgba(255,255,255,1), transparent),
            radial-gradient(1.2px 1.2px at 130px 80px, rgba(255,255,255,0.6), transparent),
            radial-gradient(1.4px 1.4px at 160px 120px, rgba(255,255,255,0.8), transparent);
          background-size: 250px 250px;
          opacity: 0.5;
          animation: twinkle 15s infinite linear;
        }
        @keyframes twinkle { from { background-position: 0 0; } to { background-position: -250px 0; } }

        /* HEADER */
        .bb-header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          height: 70px; display: flex; align-items: center; justify-content: space-between;
          padding: 0 24px;
          transition: background 0.4s, border-color 0.4s;
        }
        .bb-header.scrolled {
          background: ${colors.background}da;
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid ${colors.border};
        }

        /* BOTTOM NAV */
        .bottom-nav {
          position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;
          height: 65px; background: ${colors.background}eb;
          border-top: 1px solid ${colors.border};
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          display: flex; align-items: stretch;
          padding-bottom: env(safe-area-inset-bottom, 0px);
        }
        .bnav-btn {
          flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 4px; background: none; border: none; cursor: pointer;
          color: rgba(240,230,211,0.35); transition: color 0.25s, transform 0.2s;
          -webkit-tap-highlight-color: transparent; touch-action: manipulation; padding: 0;
        }
        .bnav-btn.active { color: ${colors.primary}; transform: translateY(-2px); }
        .bnav-label { font-family: 'Montserrat', sans-serif; font-size: 9px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }

        /* HERO GRAIN */
        .hero-grain {
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E");
          pointer-events: none; opacity: 0.6;
        }

        /* MENU CARD */
        .menu-card {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid ${colors.border};
          transition: background 0.3s, transform 0.2s;
          -webkit-tap-highlight-color: transparent;
          background: rgba(255,255,255,0.01);
        }
        .menu-card:active { background: ${colors.primary}15; }
        
        /* FILTER CHIPS */
        .filter-chip {
          font-family: 'Montserrat', sans-serif; font-size: 10px; font-weight: 600;
          letter-spacing: 0.08em; text-transform: uppercase;
          border: 1px solid ${colors.primary}4d; background: ${colors.background}99;
          color: rgba(240,230,211,0.6); padding: 10px 16px; border-radius: 30px;
          cursor: pointer; transition: all 0.3s; white-space: nowrap;
          -webkit-tap-highlight-color: transparent; touch-action: manipulation;
          flex-shrink: 0;
        }
        .filter-chip.active { background: linear-gradient(45deg, ${colors.primary}, ${colors.primarySecondary}); border-color: transparent; color: #080604; box-shadow: 0 4px 15px ${colors.primary}4d; }
        
        /* Filter container for mobile */
        .filter-scroll {
          display: flex; gap: 10px; padding: 0 24px 32px;
          overflow-x: auto; scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x mandatory;
        }
        .filter-scroll::-webkit-scrollbar { display: none; }
        
        /* Scroll fade indicators */
        .filter-wrapper { position: relative; }
        .filter-wrapper::before, .filter-wrapper::after {
          content: ''; position: absolute; top: 0; bottom: 32px; width: 30px;
          pointer-events: none; z-index: 2;
        }
        .filter-wrapper::before {
          left: 0; background: linear-gradient(to right, ${colors.background} 0%, transparent 100%);
        }
        .filter-wrapper::after {
          right: 0; background: linear-gradient(to left, ${colors.background} 0%, transparent 100%);
        }

        /* INPUTS */
        .bb-input {
          width: 100%; background: rgba(255,255,255,0.03);
          border: 1px solid ${colors.border}; border-radius: 8px;
          color: ${colors.text}; font-family: 'Montserrat', sans-serif; font-size: 15px;
          padding: 16px; outline: none; transition: all 0.3s;
          -webkit-appearance: none;
        }
        .bb-input:focus { border-color: ${colors.primary}; background: rgba(255,255,255,0.05); box-shadow: 0 0 0 3px ${colors.primary}1a; }
        .bb-input::placeholder { color: rgba(240,230,211,0.22); }
        textarea.bb-input { resize: none; }

        /* CTA BUTTON */
        .btn-cta {
          font-family: 'Montserrat', sans-serif; font-size: 11px; font-weight: 600;
          letter-spacing: 0.15em; text-transform: uppercase;
          border: 1px solid ${colors.primary}; background: transparent; color: ${colors.primary}; border-radius: 50px;
          padding: 16px 34px; cursor: pointer; transition: all 0.3s;
          text-decoration: none; display: inline-flex; align-items: center; gap: 10px;
          min-height: 48px; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
          position: relative; overflow: hidden;
        }
        .btn-cta:active { transform: scale(0.98); }
        .btn-cta.filled { background: linear-gradient(45deg, ${colors.primary}, ${colors.primarySecondary}); border: none; color: #080604; box-shadow: 0 4px 20px ${colors.primary}66; }
        .btn-cta.full { width: 100%; justify-content: center; }

        /* INFO ROW */
        .info-row {
          display: flex; align-items: center; gap: 16px;
          padding: 20px 0; border-bottom: 1px solid ${colors.border};
          text-decoration: none; color: inherit; min-height: 60px;
          transition: opacity 0.2s;
        }
        .info-row:active { opacity: 0.7; }
        .info-row:last-child { border-bottom: none; }

        /* SOCIAL BTN */
        .social-btn {
          width: 50px; height: 50px; border: 1px solid ${colors.primary}33;
          display: flex; align-items: center; justify-content: center;
          color: ${colors.primary}; text-decoration: none; transition: all 0.3s; border-radius: 50%;
          background: rgba(255,255,255,0.03);
          -webkit-tap-highlight-color: transparent; touch-action: manipulation;
        }
        .social-btn:active { background: ${colors.primary}; color: #080604; }

        /* ANIMATIONS */
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        .fu  { animation: fadeUp 1.2s 0s    cubic-bezier(0.16, 1, 0.3, 1) both; }
        .fu2 { animation: fadeUp 1.2s 0.2s  cubic-bezier(0.16, 1, 0.3, 1) both; }
        .fu3 { animation: fadeUp 1.2s 0.4s  cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes rotateSlow { to { transform: rotate(360deg); } }
        .spin { animation: rotateSlow 40s linear infinite; }
        @keyframes pulse { 0%,100%{opacity:0.4; transform:scale(1)} 50%{opacity:0.6; transform:scale(1.05)} }
        .pulse-glow { animation: pulse 4s infinite ease-in-out; }

        /* DESKTOP OVERRIDES */
        @media (min-width: 768px) {
          .bb-header { height: 75px; padding: 0 48px; }
          .d-nav { display: flex !important; gap: 40px; }
          .bottom-nav { display: none !important; }
          .page-body { padding-bottom: 0 !important; }
          .sp { padding-left: 48px !important; padding-right: 48px !important; }
          .menu-grid { display: grid !important; grid-template-columns: 1fr 1fr; gap: 20px; padding: 0 48px !important; }
          .hl-grid { display: grid !important; grid-template-columns: 1fr 1fr; gap: 0; }
          .ct-grid { display: grid !important; grid-template-columns: 1fr 1fr; gap: 56px; }
          .hero-h1 { font-size: clamp(82px, 16vw, 140px) !important; }
          .menu-card { border-radius: 12px; border-bottom: none; margin-bottom: 0; background: rgba(255,255,255,0.02); border: 1px solid ${colors.border}; }
          .menu-card:hover { background: ${colors.primary}0d; transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
          .btn-cta:hover { transform: translateY(-2px); box-shadow: 0 5px 20px ${colors.primary}4d; }
          .social-btn:hover { background: ${colors.primary}; color: #080604; transform: translateY(-2px); }
          .nav-link {
            font-family: 'Montserrat', sans-serif; font-size: 10px; font-weight: 500;
            letter-spacing: 0.2em; text-transform: uppercase;
            color: ${colors.text}; text-decoration: none; position: relative; padding-bottom: 5px; transition: color 0.3s;
          }
          .nav-link::after { content:''; position:absolute; bottom:0; left:0; width:0; height:1px; background:${colors.primary}; transition:width .35s ease; }
          .nav-link:hover { color: ${colors.primary}; }
          .nav-link:hover::after { width: 100%; }
          .filter-scroll { justify-content: center !important; overflow-x: visible !important; }
          .filter-wrapper::before, .filter-wrapper::after { display: none !important; }
          .filter-chip { padding: 10px 20px !important; font-size: 11px !important; }
        }
      `}</style>

      {/* Cosmic Background Elements */}
      <div className="cosmic-orb orb-1" />
      <div className="cosmic-orb orb-2" />

      {/* ── HEADER ── */}
      <header className={`bb-header${scrolled ? ' scrolled' : ''}`}>
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img 
            src={images.logo} 
            alt={`${name} Logo`} 
            style={{ height: '42px', width: '42px', borderRadius: '50%', objectFit: 'cover', border: `1px solid ${colors.primary}66`, boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }} 
          />
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: 400, letterSpacing: '0.1em', color: colors.text }}>
            {name.split(' ')[0]} <span style={{ color: colors.primary }}>{name.split(' ').slice(1).join(' ')}</span>
          </span>
        </a>
        <nav className="d-nav" style={{ display: 'none' }}>
          {[['#menu','Menu'],['#location','Emplacement'],['#contact','Contact']].map(([href, label]) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </nav>
      </header>

      {/* ── PAGE BODY ── */}
      <div className="page-body" style={{ paddingBottom: '65px' }}>

        {/* ─── HERO ─── */}
        <section id="hero" style={{ position: 'relative', minHeight: '100svh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '80px 24px 48px' }}>
          {/* Background Image */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${images.hero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />
          {/* Dark overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(8,6,4,0.75)' }} />
          <div className="star-layer" />
          <div className="hero-grain" />

          {/* Rotating ring text */}
          <div className="spin" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 'min(420px, 95vw)', height: 'min(420px, 95vw)', pointerEvents: 'none' }}>
            <svg viewBox="0 0 360 360" style={{ width: '100%', height: '100%', opacity: 0.15 }}>
              <defs><path id="cp" d="M180,180 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0" /></defs>
              <text style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '11px', letterSpacing: '0.25em', fill: colors.primary }}>
                <textPath href="#cp">{heroRingText}</textPath>
              </text>
            </svg>
          </div>

          {/* Central Glow */}
          <div className="pulse-glow" style={{ position: 'absolute', width: '300px', height: '300px', background: `radial-gradient(circle, ${colors.primary}26 0%, transparent 70%)`, top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }} />

          {/* Text content */}
          <div style={{ position: 'relative', textAlign: 'center', zIndex: 1, width: '100%' }}>
            <span className="fu sans" style={{ fontSize: '10px', letterSpacing: '0.5em', textTransform: 'uppercase', color: colors.primary, fontWeight: 600, display: 'block', marginBottom: '24px', opacity: 0.9 }}>{tagline}</span>
            <h1 className="fu2 hero-h1" style={{ fontSize: 'clamp(60px, 18vw, 100px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 0.9, color: colors.text, marginBottom: '20px', textShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
              {name.split(' ')[0]}<br /><em style={{ color: colors.primary, fontStyle: 'italic', fontFamily: "'Cormorant Garamond', serif" }}>{name.split(' ').slice(1).join(' ')}</em>
            </h1>
            {arabicSlogan && (
              <p className="fu3 arabic" style={{ fontSize: '18px', fontWeight: 400, color: colors.primary, marginBottom: '30px', lineHeight: 1.6, fontStyle: 'italic' }}>
                {arabicSlogan}
              </p>
            )}
            <div className="fu3" style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
              <a href="#menu" className="btn-cta filled full" style={{ maxWidth: '300px' }} onClick={() => setActiveTab('menu')}>Explorer le Menu</a>
              <a href="#location" className="btn-cta full" style={{ maxWidth: '300px' }} onClick={() => setActiveTab('location')}>Nous Trouver</a>
            </div>
          </div>

          {/* Scroll cue */}
          <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
             <div style={{ width: '24px', height: '40px', borderRadius: '15px', border: `1px solid ${colors.primary}66`, position: 'relative', display: 'flex', justifyContent: 'center', paddingTop: '8px' }}>
                <div style={{ width: '4px', height: '8px', borderRadius: '2px', background: colors.primary, animation: 'scrollBounce 2s infinite' }} />
             </div>
          </div>
          <style>{`@keyframes scrollBounce { 0%, 100% { transform: translateY(0); opacity: 1; } 50% { transform: translateY(10px); opacity: 0.3; } }`}</style>
        </section>

        {/* ─── TICKER STRIP ─── */}
        {ui.showTickerStrip && (
          <div style={{ background: colors.primary, padding: '14px 0', overflow: 'hidden', whiteSpace: 'nowrap' }}>
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="sans" style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#080604', fontWeight: 700, marginRight: '50px' }}>
                {ui.tickerText}
              </span>
            ))}
          </div>
        )}

        {/* ─── ABOUT US ─── */}
        {ui.showAboutSection && (
          <section id="about" style={{ padding: '60px 24px', position: 'relative' }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '32px',
              alignItems: 'center',
            }}>
              {/* Text Section */}
              <div style={{ textAlign: 'center' }}>
                <span className="sans" style={{ 
                  fontSize: '10px', 
                  fontWeight: 600, 
                  letterSpacing: '0.4em', 
                  textTransform: 'uppercase', 
                  color: colors.primary, 
                  display: 'block', 
                  marginBottom: '16px' 
                }}>À Propos</span>
                <h2 style={{ 
                  fontSize: 'clamp(36px, 10vw, 52px)', 
                  fontWeight: 300, 
                  letterSpacing: '0.02em', 
                  lineHeight: 1.1, 
                  marginBottom: '20px',
                  color: colors.text,
                }}>
                  Notre <em style={{ color: colors.primary, fontStyle: 'italic' }}>Histoire</em>
                </h2>
                <p style={{ 
                  fontSize: '16px', 
                  fontWeight: 300, 
                  color: colors.textMuted, 
                  lineHeight: 1.8, 
                  marginBottom: '16px',
                }}>
                  {description}
                </p>
                <p style={{ 
                  fontSize: '16px', 
                  fontWeight: 300, 
                  color: colors.textMuted, 
                  lineHeight: 1.8,
                }}>
                  {secondaryDescription}
                </p>
              </div>
              
              {/* Image Grid */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(2, 1fr)', 
                gap: '12px',
                width: '100%',
                maxWidth: '500px',
              }}>
                <div style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  aspectRatio: '1',
                }}>
                  <img 
                    src={images.about[1]}
                    alt={`${name} - Interior`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  aspectRatio: '1',
                }}>
                  <img 
                    src={images.about[2]}
                    alt={`${name} - Ambiance`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  aspectRatio: '1',
                }}>
                  <img 
                    src={images.about[3]}
                    alt={`${name} - Coffee`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </div>
                <div style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  aspectRatio: '1',
                  background: `${colors.primary}1a`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '8px',
                }}>
                  <span style={{ fontSize: '32px', fontWeight: 300, color: colors.primary }}>☕</span>
                  <span className="sans" style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: colors.textMuted }}>{tagline}</span>
                </div>
              </div>
            </div>
            
            {/* Desktop styles */}
            <style>{`
              @media (min-width: 768px) {
                #about > div {
                  flex-direction: row;
                  align-items: center;
                  gap: 60px;
                  max-width: 1100px;
                  margin: 0 auto;
                }
                #about > div > div:first-child {
                  flex: 1;
                  text-align: left;
                }
                #about > div > div:last-child {
                  flex: 1;
                  max-width: 450px;
                }
              }
            `}</style>
          </section>
        )}

        {/* ─── MENU ─── */}
        {ui.showMenuSection && (
          <section id="menu" style={{ padding: '80px 0 48px', position: 'relative' }}>
            <div className="sp" style={{ padding: '0 24px', marginBottom: '36px', textAlign: 'center' }}>
              <span className="sans" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.4em', textTransform: 'uppercase', color: colors.primary, display: 'block', marginBottom: '12px' }}>Nos Offres</span>
              <h2 style={{ fontSize: 'clamp(44px, 12vw, 68px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1, marginBottom: '24px' }}>Menu</h2>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '30px' }}>
                <div style={{ width: '40px', height: '1px', background: colors.border }} />
                <Star size={12} color={colors.primary} style={{ marginTop: '-5px' }} />
                <div style={{ width: '40px', height: '1px', background: colors.border }} />
              </div>
            </div>

            {/* Filter chips */}
            <div className="filter-wrapper">
              <div className="filter-scroll" style={{ justifyContent: 'flex-start' }}>
                {menuCategories.map((cat) => (
                  <button 
                    key={cat.id} 
                    className={`filter-chip${activeFilter === cat.id ? ' active' : ''}`} 
                    onClick={() => setActiveFilter(cat.id)} 
                    style={{ scrollSnapAlign: 'start' }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu items */}
            <div className="menu-grid sp" style={{ padding: '0 24px' }}>
              {filtered.map((item: MenuItem) => (
                <div key={item.name} className="menu-card">
                  <div style={{ flex: 1, paddingRight: '20px' }}>
                    <p style={{ fontSize: '22px', fontWeight: 400, color: colors.text, marginBottom: '6px', letterSpacing: '0.01em' }}>{item.name}</p>
                    <p className="sans" style={{ fontSize: '12px', color: colors.textMuted, letterSpacing: '0.02em', lineHeight: 1.5 }}>{item.description}</p>
                  </div>
                  <span className="sans" style={{ fontSize: '15px', fontWeight: 600, color: colors.primary, flexShrink: 0, background: `${colors.primary}1a`, padding: '4px 10px', borderRadius: '4px' }}>{item.price}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ─── QUOTE ─── */}
        {ui.showQuoteSection && arabicSlogan && (
          <div style={{ background: `linear-gradient(180deg, ${colors.primary}05 0%, transparent 100%)`, borderTop: `1px solid ${colors.border}`, padding: '70px 32px', textAlign: 'center', position: 'relative' }}>
             <div style={{ position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', width: '6px', height: '6px', background: colors.primary, borderRadius: '50%' }} />
            <p className="arabic" style={{ fontSize: 'clamp(22px, 6vw, 36px)', fontWeight: 300, color: `${colors.text}d9`, lineHeight: 1.5, letterSpacing: '0.02em', maxWidth: '600px', margin: '0 auto' }}>
              "{arabicSlogan}"
            </p>
            <p className="sans" style={{ marginTop: '20px', fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: colors.primary, fontWeight: 600 }}>— {name}</p>
          </div>
        )}

        {/* ─── LOCATIONS ─── */}
        {ui.showLocationsSection && (
          <section id="location" style={{ padding: '80px 0 48px' }}>
            <div className="sp" style={{ padding: '0 24px', marginBottom: '36px', textAlign: 'center' }}>
              <span className="sans" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.4em', textTransform: 'uppercase', color: colors.primary, display: 'block', marginBottom: '12px' }}>Nous Trouver</span>
              <h2 style={{ fontSize: 'clamp(44px, 12vw, 68px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1 }}>Nos Emplacements</h2>
            </div>

            <div style={{ padding: '0 24px' }}>
              {locations.map((loc, idx) => (
                <div key={idx} style={{ 
                  marginBottom: '40px', 
                  padding: '24px', 
                  borderRadius: '12px', 
                  background: `${colors.primary}05`, 
                  border: `1px solid ${colors.border}` 
                }}>
                  <h3 style={{ 
                    fontSize: '24px', 
                    fontWeight: 400, 
                    color: colors.primary, 
                    marginBottom: '16px',
                    letterSpacing: '0.02em'
                  }}>
                    {loc.name}
                  </h3>
                  
                  <a 
                    href={`tel:${loc.phone.replace(/\s/g, '')}`}
                    className="info-row"
                  >
                    <Phone size={20} color={colors.primary} />
                    <div>
                      <p className="sans" style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: colors.textMuted, marginBottom: '4px' }}>Téléphone</p>
                      <p style={{ fontSize: '16px', fontWeight: 400 }}>{loc.phone}</p>
                    </div>
                  </a>
                  
                  <div className="info-row">
                    <MapPin size={20} color={colors.primary} />
                    <div>
                      <p className="sans" style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: colors.textMuted, marginBottom: '4px' }}>Adresse</p>
                      <p style={{ fontSize: '16px', fontWeight: 400 }}>{loc.address}</p>
                    </div>
                  </div>

                  {/* Embedded Google Map */}
                  {loc.coordinates && (
                    <div style={{ 
                      marginTop: '20px', 
                      borderRadius: '8px', 
                      overflow: 'hidden',
                      border: `1px solid ${colors.border}`
                    }}>
                      <iframe
                        width="100%"
                        height="250"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://maps.google.com/maps?q=${loc.coordinates}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                      />
                    </div>
                  )}
                  
                  {/* Link to open in Google Maps */}
                  <a 
                    href={`https://www.google.com/maps/dir/?api=1&destination=${loc.coordinates}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-block',
                      marginTop: '16px',
                      color: colors.primary,
                      textDecoration: 'none',
                      fontSize: '14px',
                      fontWeight: 500,
                    }}
                  >
                    Ouvrir dans Google Maps →
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ─── CONTACT ─── */}
        {ui.showContactSection && (
          <section id="contact" style={{ padding: '80px 24px 48px' }}>
            <div className="sp" style={{ padding: '0 24px', marginBottom: '36px', textAlign: 'center' }}>
              <span className="sans" style={{ fontSize: '10px', fontWeight: 600, letterSpacing: '0.4em', textTransform: 'uppercase', color: colors.primary, display: 'block', marginBottom: '12px' }}>Contact</span>
              <h2 style={{ fontSize: 'clamp(44px, 12vw, 68px)', fontWeight: 300, letterSpacing: '0.02em', lineHeight: 1, marginBottom: '24px' }}>Envoyez-nous un message</h2>
            </div>

            <div style={{ padding: '0 24px', maxWidth: '600px', margin: '0 auto' }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <input
                  type="text"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bb-input"
                />
                <input
                  type="email"
                  placeholder="Votre email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bb-input"
                />
                <textarea
                  placeholder="Votre message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bb-input"
                />
                <button type="submit" className="btn-cta filled full">
                  <Send size={16} />
                  Envoyer
                </button>
              </form>

              {submitted && (
                <div style={{ 
                  marginTop: '24px', 
                  padding: '16px', 
                  borderRadius: '8px', 
                  background: `${colors.primary}1a`, 
                  border: `1px solid ${colors.primary}`,
                  textAlign: 'center'
                }}>
                  <p className="sans" style={{ fontSize: '14px', color: colors.primary, fontWeight: 600 }}>
                    Merci ! Votre message a été envoyé avec succès.
                  </p>
                </div>
              )}

              {/* Social Links */}
              {(contact.instagram || contact.facebook || contact.tiktok) && (
                <div style={{ marginTop: '40px', textAlign: 'center' }}>
                  <p className="sans" style={{ fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: colors.textMuted, marginBottom: '20px' }}>
                    Suivez-nous
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                    {contact.instagram && (
                      <a 
                        href={`https://instagram.com/${contact.instagram.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                        aria-label="Instagram"
                      >
                        <Share2 size={20} />
                      </a>
                    )}
                    {contact.facebook && (
                      <a 
                        href={contact.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                        aria-label="Facebook"
                      >
                        <Share2 size={20} />
                      </a>
                    )}
                    {contact.tiktok && (
                      <a 
                        href={`https://tiktok.com/@${contact.tiktok.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-btn"
                        aria-label="TikTok"
                      >
                        <Share2 size={20} />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>

      {/* ── BOTTOM NAVIGATION ── */}
      <nav className="bottom-nav">
        <button 
          className={`bnav-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => scrollTo('hero', 'home')}
        >
          <HomeIcon size={20} />
          <span className="bnav-label">Accueil</span>
        </button>
        {ui.showMenuSection && (
          <button 
            className={`bnav-btn ${activeTab === 'menu' ? 'active' : ''}`}
            onClick={() => scrollTo('menu', 'menu')}
          >
            <Coffee size={20} />
            <span className="bnav-label">Menu</span>
          </button>
        )}
        {ui.showLocationsSection && (
          <button 
            className={`bnav-btn ${activeTab === 'location' ? 'active' : ''}`}
            onClick={() => scrollTo('location', 'location')}
          >
            <MapPin size={20} />
            <span className="bnav-label">Lieux</span>
          </button>
        )}
        {ui.showContactSection && (
          <button 
            className={`bnav-btn ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => scrollTo('contact', 'contact')}
          >
            <Mail size={20} />
            <span className="bnav-label">Contact</span>
          </button>
        )}
      </nav>
    </div>
  );
}
