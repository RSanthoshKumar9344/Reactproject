import React from 'react';

export default function Footer() {
  return (
    <footer style={{ textAlign: 'center', padding: '1.2rem', borderTop: '1px solid #eee', marginTop: '2rem' }}>
      <small>© {new Date().getFullYear()} My E-Shop</small>
    </footer>
  );
}
