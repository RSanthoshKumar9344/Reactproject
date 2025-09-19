import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAdd }) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 6, padding: 12 }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img src={product.image} alt={product.name} style={{ width: '100%', height: 160, objectFit: 'cover', borderRadius: 4 }} />
        <h3 style={{ margin: '0.5rem 0' }}>{product.name}</h3>
      </Link>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>₹{product.price}</strong>
        <button onClick={() => onAdd(product)} style={{ padding: '6px 10px', borderRadius: 6, cursor: 'pointer' }}>
          Add
        </button>
      </div>
    </div>
  );
}
