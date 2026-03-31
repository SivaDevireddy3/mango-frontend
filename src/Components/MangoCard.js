import React, { useState } from 'react';
import { ShoppingCart, Star, Package } from 'lucide-react';
import { useCart } from '../Context/CartContext';
import toast from 'react-hot-toast';
import './MangoCard.css';

const MangoCard = ({ mango }) => {
  const { dispatch } = useCart();
  const [adding, setAdding] = useState(false);

  const handleAddToCart = () => {
    setAdding(true);
    dispatch({ type: 'ADD_TO_CART', payload: mango });
    toast.success(`${mango.name} added to cart! 🥭`);
    setTimeout(() => setAdding(false), 600);
  };

  const imageUrl = mango.imageUrl
    ? `http://localhost:8080${mango.imageUrl}`
    : null;

  return (
    <div className="mango-card">
      <div className="card-image-wrap">
        {imageUrl ? (
          <img src={imageUrl} alt={mango.name} className="card-img" />
        ) : (
          <div className="card-img-placeholder">🥭</div>
        )}
        {mango.stock <= 5 && mango.stock > 0 && (
          <span className="stock-badge low">Only {mango.stock} left!</span>
        )}
        {mango.stock === 0 && (
          <span className="stock-badge out">Out of Stock</span>
        )}
        <div className="card-overlay">
          <span className="origin-tag">{mango.origin || 'Premium'}</span>
        </div>
      </div>

      <div className="card-body">
        <div className="card-header-row">
          <h3 className="card-title">{mango.name}</h3>
          <div className="rating">
            <Star size={13} fill="#FFB703" color="#FFB703" />
            <span>{mango.rating || '4.8'}</span>
          </div>
        </div>

        <p className="card-desc">{mango.description}</p>

        <div className="card-meta">
          <Package size={13} />
          <span>{mango.weight || '1 kg'} per box</span>
        </div>

        <div className="card-footer">
          <div className="price-block">
            <span className="price">₹{mango.price?.toFixed(2)}</span>
            <span className="per-unit">/ box</span>
          </div>
          <button
            className={`add-btn ${adding ? 'adding' : ''}`}
            onClick={handleAddToCart}
            disabled={mango.stock === 0 || adding}
          >
            <ShoppingCart size={16} />
            {adding ? 'Added!' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MangoCard;