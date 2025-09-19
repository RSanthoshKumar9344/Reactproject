import React from 'react';

export default function QuantitySelector({ value, onChange }) {
  const dec = () => onChange(Math.max(1, value - 1));
  const inc = () => onChange(value + 1);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <button onClick={dec} aria-label="decrease">-</button>
      <input value={value} onChange={e => onChange(Math.max(1, +e.target.value || 1))} style={{ width: 40, textAlign: 'center' }} />
      <button onClick={inc} aria-label="increase">+</button>
    </div>
  );
}
