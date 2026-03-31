import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <div className="footer-logo">
          <Leaf size={22} />
          <span>MangoGrove</span>
        </div>
        <p>Premium farm-fresh mangoes delivered straight from our orchard to your doorstep.</p>
      </div>
      <div className="footer-links">
        <h4>Quick Links</h4>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart</Link>
      </div>
      <div className="footer-contact">
        <h4>Contact Us</h4>
        <div className="contact-row"><Phone size={14} /><span>+91 98765 43210</span></div>
        <div className="contact-row"><Mail size={14} /><span>hello@mangogrove.in</span></div>
        <div className="contact-row"><MapPin size={14} /><span>Ratnagiri, Maharashtra</span></div>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2025 MangoGrove. Made with 🥭 in India</p>
    </div>
  </footer>
);

export default Footer;