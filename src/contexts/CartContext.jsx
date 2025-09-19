import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const initialState = {
  items: [] // { id, name, price, qty, image }
};

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload;
    case 'ADD': {
      const item = action.payload;
      const exist = state.items.find(i => i.id === item.id);
      if (exist) {
        return {
          ...state,
          items: state.items.map(i => i.id === item.id ? { ...i, qty: i.qty + item.qty } : i)
        };
      }
      return { ...state, items: [...state.items, item] };
    }
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i)
      };
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case 'CLEAR':
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // load from localStorage
  useEffect(() => {
    const raw = localStorage.getItem('cart_v1');
    if (raw) dispatch({ type: 'INIT', payload: JSON.parse(raw) });
  }, []);

  // persist
  useEffect(() => {
    localStorage.setItem('cart_v1', JSON.stringify(state));
  }, [state]);

  const addToCart = (product, qty = 1) => {
    dispatch({ type: 'ADD', payload: { ...product, qty } });
  };
  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  const removeFromCart = id => dispatch({ type: 'REMOVE', payload: id });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const itemsCount = state.items.reduce((s, i) => s + i.qty, 0);
  const total = state.items.reduce((s, i) => s + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ cart: state, addToCart, updateQty, removeFromCart, clearCart, itemsCount, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
