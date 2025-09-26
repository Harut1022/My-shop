import React, { useEffect, useState } from "react";
import "../style/cart.css";
import { getCart } from "../services/cartService";
import CartList from "../components/cart/cartList";
import ShippingForm from "../components/cart/shippingform";
import CartCheckout from "../components/cart/cartCheckout";
// import { FaTrashAlt, FaCheckCircle } from "react-icons/fa";

function Cart({baba,bucket,onDelete,onUpdate}) {

  const [cart,setCart] = useState({
  userId: baba,
  items: [],
  totalAmount: 0,
  createdAt: ""
  })

  useEffect(()  =>{
    if(baba) getCart(baba).then((data)=>setCart(data))
  },[baba])
  const [checkout, setCheckout] = useState(false);
  const [shipping,setShipping] = useState({})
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

   
return (
  <div className="cart-wrapper">
    <h1 className="cart-main-title">🛒 My Cart</h1>
    <div className="cart-container flex-layout">
        {/* Left side: Cart Items */}
          <CartList cart = {cart}/>

            {/* Right side: Shipping Form */}
          <ShippingForm/>
    </div>
     {/* Bottom line with Total + Checkout */}
      
        <CartCheckout cart = {cart}/>
  </div>
)


}

export default Cart
