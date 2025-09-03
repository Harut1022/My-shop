import React, { useState } from "react";
import "../style/cart.css";
// import { FaTrashAlt, FaCheckCircle } from "react-icons/fa";

function Cart({bucket,products}) {
  const filtered = bucket.map(a=>{
    products.filter(b =>a.productId.localeCompare(b.id) === b.id)
  })
  console.log(bucket,products,filtered)
  // const [cartItems, setCartItems] = useState(items);
  const [checkout, setCheckout] = useState(false);

  // const handleRemove = (id) => {
  //   setCartItems(cartItems.filter(item => item.id !== id));
  // };

  const handleCheckout = () => {
    setCheckout(true);
    setTimeout(() => {
      alert("Thank you for your purchase! 🎉");
      setCartItems([]);
      setCheckout(false);
    }, 2000);
  };

  //const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);
   
  return (
    <div className="cart-container">
      <h1 className="cart-title">🛒 My Cart</h1>

      {bucket.length === 0 ? (
        <p className="empty-cart">Your cart is empty 😢</p>
      ) : (
        <div className="cart-items">
          {bucket.map(item => {
  const product = products.find(a => a.id === item.productId);

  return (
    <div key={product?.id} className="cart-item animate-item">
      {product && (
        <img 
          src={product.imageUrl} 
          alt={product?.name} 
          className="cart-item-img" 
        />
      )}
      <div className="cart-item-info">
        <h2>{item.name}</h2>
        <p>${item.price.toFixed(2)}</p>
        {item.createdAt && (
          <small className="cart-time">🕒 {item.createdAt}</small>
        )}
      </div>
      <button
        className="cart-remove"
        onClick={() => handleRemove(item.id)}
      >
        {/* <FaTrashAlt /> */}
      </button>
    </div>
  );
})}

        </div>
      )}

      {bucket.length > 0 && (
        <div className="cart-footer">
          <h3>Total: ${bucket.totalAmount?.toFixed(2)}</h3>
          <button className={`checkout-btn ${checkout ? "checkout-active" : ""}`} onClick={handleCheckout}>
            {checkout ? <FaCheckCircle className="check-icon" /> : "Checkout"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
