import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, Leaf, Award } from 'lucide-react';
import { getAllMangoes } from './api';
import MangoCard from './MangoCard';
import './HomePage.css';

const features = [
  { icon: <Truck size={28} />, title: 'Free Delivery', desc: 'On orders above ₹999' },
  { icon: <Shield size={28} />, title: 'Quality Assured', desc: '100% fresh guarantee' },
  { icon: <Leaf size={28} />, title: 'Farm Fresh', desc: 'Straight from our orchards' },
  { icon: <Award size={28} />, title: 'Premium Grade', desc: 'Hand-picked by experts' },
];

const HomePage = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllMangoes()
      .then(r => setFeatured(r.data.slice(0, 4)))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg-decor" />
        <div className="container hero-inner">
          <div className="hero-text fade-in-up">
            <span className="hero-tag">🌿 Farm Fresh Since 1990</span>
            <h1 className="hero-title">
              The King of <br />
              <span className="highlight">Fruits</span>, Delivered
            </h1>
            <p className="hero-sub">
              Discover premium varieties of mangoes, hand-picked from our family orchards
              in Ratnagiri. Sweet, juicy, and delivered fresh to your home.
            </p>
            <div className="hero-ctas">
              <Link to="/shop" className="btn-primary">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="btn-secondary">Explore Varieties</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-blob" />
            <div className="hero-mango">🥭</div>
            <div className="hero-badge badge-1">Alphonso<br /><small>₹649/box</small></div>
            <div className="hero-badge badge-2">100%<br /><small>Organic</small></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon">{f.icon}</div>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Star Varieties</h2>
            <p>Each mango is a story of sunshine, rain, and generations of love</p>
          </div>

          {loading ? (
            <div className="skeleton-grid">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="skeleton" style={{ height: 380, borderRadius: 20 }} />
              ))}
            </div>
          ) : featured.length > 0 ? (
            <div className="product-grid">
              {featured.map(m => <MangoCard key={m.id} mango={m} />)}
            </div>
          ) : (
            <div className="empty-state">
              <span>🥭</span>
              <p>No mangoes listed yet. Check back soon!</p>
            </div>
          )}

          <div className="view-all-wrap">
            <Link to="/shop" className="btn-primary">
              View All Mangoes <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <h2>Taste the Sweetness of Nature</h2>
          <p>Order today and get same-day dispatch for orders before 2 PM</p>
          <Link to="/shop" className="btn-primary">Start Shopping</Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;