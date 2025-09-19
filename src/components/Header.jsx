import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function Header() {
  const { itemsCount } = useCart();
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #eee' }}>
      <div>
        <Link to="/" style={{ textDecoration: 'none', color: '#111', fontWeight: '700' }}>My E-Shop</Link>
      </div>
      <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link to="/products">Products</Link>
        <Link to="/checkout">Cart ({itemsCount})</Link>
      </nav>
    </header>
  );
}
