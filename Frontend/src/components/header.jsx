// src/components/Header.js
import React from "react";
import "../style/Header.css"; // css-ը կապում ենք
import {NavLink,Outlet} from "react-router-dom"

function Header({count}) {
  return (
    <header className="header">
        <div className="logo">
            <h1>My Shop</h1>
        </div>
      <nav>
        <ul className="nav-list">
          <li><NavLink to= "/">Home</NavLink></li>
          <li><NavLink to= "/category">Category</NavLink></li>
          <li className="cart-link">
              <NavLink to= "/cart">Cart</NavLink>
                <span
                    className={`cart-count ${count === 0 ? "zero" : "has-items"}`}
                  >
                    {count}
                </span>
            </li>
          <li><NavLink to= "/order">Orders</NavLink></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
