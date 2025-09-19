import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/api';
import QuantitySelector from '../components/QuantitySelector';
import { useCart } from '../contexts/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    getProductById(id).then(setProduct);
  }, [id]);

  if (!product)
    return (
      <div style={{ textAlign: 'center', marginTop: '5rem', fontSize: '1.5rem' }}>
        Loading...
      </div>
    );

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '50px',
        padding: '3rem',
        fontFamily: 'Arial, sans-serif',
        background: '#f0f2f5',
        minHeight: '80vh',
        alignItems: 'center',
      }}
    >
      {/* Product Image */}
      <div
        style={{
          perspective: '1000px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '80%',
            borderRadius: '12px',
            transition: 'transform 0.5s, box-shadow 0.5s',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
          }}
          onMouseEnter={e => (e.currentTarget.style.transform = 'rotateY(10deg) scale(1.05)')}
          onMouseLeave={e => (e.currentTarget.style.transform = 'rotateY(0deg) scale(1)')}
        />
      </div>

      {/* Product Info */}
      <div
        style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{product.name}</h2>

        {/* Description with limited height */}
        <p
          style={{
            fontSize: '1rem',
            marginBottom: '1rem',
            color: '#555',
            maxHeight: '120px', // Limit height
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {product.description}
        </p>

        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
          ₹{product.price}
        </p>

        <QuantitySelector value={qty} onChange={setQty} />

        <button
          onClick={() => addToCart(product, qty)}
          style={{
            marginTop: '1.5rem',
            padding: '12px 20px',
            backgroundColor: '#ff6b6b',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: '1rem',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'background 0.3s, transform 0.3s',
            alignSelf: 'flex-start',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.backgroundColor = '#ff4b4b';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.backgroundColor = '#ff6b6b';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          Add {qty} to Cart
        </button>
      </div>
    </div>
  );
}
