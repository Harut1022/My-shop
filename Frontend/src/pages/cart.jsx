import React, { useState } from "react";
import "../style/cart.css";
// import { FaTrashAlt, FaCheckCircle } from "react-icons/fa";

function Cart({bucket}) {
  

  const [cartItems, setCartItems] = useState(bucket.items);
  const [checkout, setCheckout] = useState(false);
  // const handleRemove = (id) => {
  //   setCartItems(cartItems.filter(item => item.id !== id));
  // };
  console.log(cartItems)
  const handleCheckout = () => {
    setCheckout(true);
    setTimeout(() => {
      alert("Thank you for your purchase! 🎉");
      setCartItems([]);
      setCheckout(false);
    }, 2000);
  };

   
return (
  <div className="cart-container">
  <h1 className="cart-title">🛒 My Cart</h1>

  {cartItems.length === 0 ? (
    <p className="empty-cart">Your cart is empty 😢</p>
  ) : (
    <div className="cart-items">
      {cartItems.map(item => (
        <div key={item?.id} className="cart-item animate-item">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="cart-item-img"
          />

          <div className="cart-item-info">
            <h2>{item.name}</h2>
            <p className="cart-description">{item.description}</p> {/* description */}
            <div className="cart-price-qty">
              <p>${item.price.toFixed(2)}</p>
              <div className="quantity-controls">
                <button onClick={() => handleDecrease(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleIncrease(item.id)}>+</button>
              </div>
            </div>
            {item.createdAt && (
              <small className="cart-time">🕒 {item.createdAt}</small>
            )}
          </div>

          <button
            className="cart-remove"
            onClick={() => handleRemove(item.id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )}

  {cartItems.length > 0 && (
    <div className="cart-footer">
      <h3>Total: ${bucket.totalAmount?.toFixed(2)}</h3>
      <button
        className={`checkout-btn ${checkout ? "checkout-active" : ""}`}
        onClick={handleCheckout}
      >
        {checkout ? <FaCheckCircle className="check-icon" /> : "Checkout"}
      </button>
    </div>
  )}
</div>

);
}

export default Cart;
