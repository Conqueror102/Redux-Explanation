import React, { useState, useEffect } from 'react';

const PRODUCTS = [
  { id: 101, name: 'Solar Panel', price: 120 },
  { id: 102, name: 'Solar Battery', price: 250 },
  { id: 103, name: 'Solar Inverter', price: 300 },
];

export default function ProductCart() {
  // Load cart from localStorage or empty array
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('productCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save cart to localStorage whenever cart changes
  useEffect(() => {
    localStorage.setItem('productCart', JSON.stringify(cart));
  }, [cart]);

  // Add product to cart or increment quantity if already exists
  function addToCart(product) {
    setCart(prevCart => {
      const productInCart = prevCart.find(item => item.id === product.id);
      if (productInCart) {
        // Increment quantity
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        // Add new product with quantity 1
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  }

  // Increment quantity of a product in cart
  function incrementQuantity(productId) {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  // Decrement quantity of a product in cart (remove if quantity reaches 0)
  function decrementQuantity(productId) {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  // Remove product from cart completely
  function removeFromCart(productId) {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  }

  // Calculate total price
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div style={{ maxWidth: 600, margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Products</h2>
      <ul>
        {PRODUCTS.map(product => (
          <li key={product.id} style={{ marginBottom: 10 }}>
            <strong>{product.name}</strong> - ${product.price.toFixed(2)}{' '}
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </li>
        ))}
      </ul>

      <h2>Your Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)} items)</h2>
      {cart.length === 0 && <p>Cart is empty</p>}
      <ul>
        {cart.map(product => (
          <li key={product.id} style={{ marginBottom: 10 }}>
            <strong>{product.name}</strong> - ${product.price.toFixed(2)} x {product.quantity} = $
            {(product.price * product.quantity).toFixed(2)}{' '}
            <button onClick={() => decrementQuantity(product.id)}>-</button>{' '}
            <button onClick={() => incrementQuantity(product.id)}>+</button>{' '}
            <button onClick={() => removeFromCart(product.id)}>Remove</button>
          </li>
        ))}
      </ul>

      {cart.length > 0 && (
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
      )}
    </div>
  );
}
