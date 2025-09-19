import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import { useCart } from '../contexts/CartContext';

export default function Products() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    getProducts().then(setList);
  }, []);

  const filtered = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', color: '#333' }}>
      
      {/* Hero Banner with Store Image */}
      <section
        style={{
          background: 'url(https://images.unsplash.com/photo-1580910051074-8f2c249a2fd3?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '7rem 2rem 4rem',
          color: '#fff',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            padding: '3rem 1rem',
            borderRadius: '12px',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: 'bold' }}>
            Welcome to Santhosh-Shop
          </h1>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6rem' }}>
            Discover amazing products and deals. Add your favorites to the cart instantly!  
            Browse electronics, clothing, footwear, home appliances, and more.  
            Shop smart, shop safe, and enjoy a seamless online shopping experience.
          </p>
        </div>
      </section>

      {/* Informative Paragraph Above Search */}
      <div style={{ textAlign: 'center', margin: '2rem 0' }}>
        <p
          style={{
            fontSize: '0.95rem',
            color: '#555',
            lineHeight: '1.5rem',
            maxWidth: '700px',
            margin: '0 auto 1.5rem auto',
          }}
        >
          Welcome to Santhosh-Shop, your one-stop online store for a wide variety of products.  
          Use the search box below to quickly find what you are looking for.  
          Each product comes with a clear description and pricing details.  
          Add items to your cart with a single click and enjoy seamless checkout.  
          We aim to provide the best shopping experience with fast delivery.  
          All products are carefully selected to ensure high quality and value.  
          Explore our featured products and special offers daily.  
          Stay updated with our latest arrivals and trending items.  
          Happy shopping at Santhosh-Shop — making online buying simple and fun!
        </p>

        {/* Search Box */}
        <input
          placeholder="Search products..."
          value={q}
          onChange={e => setQ(e.target.value)}
          style={{
            padding: '12px 20px',
            width: '100%',
            maxWidth: '500px',
            borderRadius: '50px',
            border: '1px solid #ccc',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            fontSize: '1rem',
          }}
        />
      </div>

      {/* Products Grid */}
      <section style={{ padding: '0 2rem 3rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', textAlign: 'center' }}>
          Featured Products
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
          }}
        >
          {filtered.map(p => (
            <div
              key={p.id}
              style={{
                borderRadius: '10px',
                overflow: 'hidden',
                background: '#fff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              }}
            >
              <ProductCard product={p} onAdd={() => addToCart(p, 1)} />
              <p style={{ fontSize: '0.9rem', color: '#555', marginTop: '0.5rem' }}>
                {p.description.length > 50 ? p.description.slice(0, 50) + '...' : p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Store Description / End Notes */}
      <section
        style={{
          background: '#f9f9f9',
          padding: '3rem 2rem',
          textAlign: 'center',
          marginTop: '2rem',
          borderTop: '1px solid #ddd',
        }}
      >
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Why Shop With Us?</h2>
        <p style={{ maxWidth: '800px', margin: '0 auto', lineHeight: '1.6rem', color: '#555' }}>
          At Santhosh-Shop, we offer a wide variety of products across categories including electronics, clothing, footwear, accessories, and home appliances.  
          Our platform ensures a smooth shopping experience with detailed product descriptions, real pricing, and high-quality images.  
          Add products to your cart easily and checkout securely with multiple payment options.  
          We focus on fast delivery, excellent customer support, and top-notch quality assurance.  
          Explore our featured collections, special discounts, and latest arrivals regularly.  
          Every product is carefully selected to ensure you receive the best value for your money.  
          Enjoy a seamless and enjoyable shopping journey, whether you are buying essentials or gifts.  
          We believe in making online shopping convenient, safe, and fun for everyone.  
          Stay updated with trending products and exclusive offers.  
          Experience Santhosh-Shop today — where quality meets convenience!
        </p>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: '#222',
          color: '#fff',
          textAlign: 'center',
          padding: '2rem 1rem',
          marginTop: '2rem',
        }}
      >
        <p style={{ margin: '0.5rem 0' }}>© 2025 Santhosh-Shop. All rights reserved.</p>
        <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>
          Simple demo store built with React. Enjoy shopping with safe and fast checkout.
        </p>
      </footer>
    </div>
  );
}
