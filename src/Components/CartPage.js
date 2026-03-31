import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../Context/CartContext';
import './CartPage.css';

const CartPage = () => {
  const { items, total, dispatch } = useCart();

  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity: qty } });
  const remove = (id) => dispatch({ type: 'REMOVE_FROM_CART', payload: id });

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container empty-cart">
          <div className="empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some delicious mangoes to get started!</p>
          <Link to="/shop" className="btn-primary">
            <ShoppingBag size={16} /> Browse Mangoes
          </Link>
        </div>
      </div>
    );
  }

  const shipping = total >= 999 ? 0 : 79;
  const grandTotal = total + shipping;

  return (
    <div className="cart-page">
      <div className="container cart-layout">
        <div className="cart-items-section">
          <h1>Your Cart <span>({items.length} items)</span></h1>

          <div className="cart-items">
            {items.map(item => {
              const imageUrl = item.imageUrl ? `http://localhost:8080${item.imageUrl}` : null;
              return (
                <div className="cart-item" key={item.id}>
                  <div className="item-image">
                    {imageUrl
                      ? <img src={imageUrl} alt={item.name} />
                      : <span>🥭</span>
                    }
                  </div>
                  <div className="item-details">
                    <h3>{item.name}</h3>
                    <p>{item.weight || '1 kg'} per box</p>
                    <span className="item-price">₹{item.price?.toFixed(2)}</span>
                  </div>
                  <div className="item-controls">
                    <div className="qty-control">
                      <button onClick={() => updateQty(item.id, item.quantity - 1)}>
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)}>
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="item-subtotal">₹{(item.price * item.quantity).toFixed(2)}</div>
                    <button className="remove-btn" onClick={() => remove(item.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <Link to="/shop" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-rows">
            <div className="summary-row"><span>Subtotal</span><span>₹{total.toFixed(2)}</span></div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? <span className="free-tag">FREE</span> : `₹${shipping}`}</span>
            </div>
            {shipping > 0 && (
              <div className="shipping-note">
                Add ₹{(999 - total).toFixed(2)} more for free shipping!
              </div>
            )}
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>₹{grandTotal.toFixed(2)}</span>
          </div>

          <Link to="/checkout" className="btn-primary checkout-btn">
            Proceed to Checkout <ArrowRight size={16} />
          </Link>

          <div className="payment-methods">
            <p>Secure payment via QR Code / UPI</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;