import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import QuantitySelector from '../components/QuantitySelector';

export default function Checkout() {
  const { cart, updateQty, removeFromCart, clearCart, total } = useCart();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');

  const placeOrder = (e) => {
    e.preventDefault();
    if (!cart.items.length) return alert('Cart is empty');
    if (!name || !address) return alert('Please fill name & address');
    // Simulate order placed
    alert(`Order placed! Total ₹${total}. Thank you, ${name}.`);
    clearCart();
    setName(''); setAddress('');
  };

  return (
    <div>
      <h1>Cart & Checkout</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <div>
          {cart.items.length === 0 && <p>Your cart is empty.</p>}
          {cart.items.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: 8 }}>
              <img src={item.image} alt={item.name} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 6 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{item.name}</strong>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
                <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <QuantitySelector value={item.qty} onChange={qty => updateQty(item.id, qty)} />
                  <div>₹{item.price * item.qty}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside style={{ border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
          <h3>Order Summary</h3>
          <p>Subtotal: ₹{total}</p>

          <form onSubmit={placeOrder} style={{ display: 'grid', gap: 8 }}>
            <input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} required />
            <textarea placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} required />
            <button type="submit">Place Order</button>
          </form>
        </aside>
      </div>
    </div>
  );
}
