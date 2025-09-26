// src/components/Header.js
import React from "react";
import "../style/Header.css"; // css-ը կապում ենք
import {Link, NavLink,Outlet} from "react-router-dom"

function Header({count}) {
  return (
    <header className="header">
        <div className="logo">
            <NavLink className={"header-logo"} to= "/" >My Shop</NavLink>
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
                    {count || 0}
                </span>
            </li>
          <li><NavLink to= "/order">Orders</NavLink></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header;
