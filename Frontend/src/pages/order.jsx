import React, { useState } from "react";
import "../style/order.css";
// import { FaShippingFast, FaCheckCircle } from "react-icons/fa";

function Order({ orders }) {
  const [orderList, setOrderList] = useState(orders || []);

  const getStatusIcon = (status) => {
    switch (status) {
      case "shipped":
        return <FaShippingFast className="status-icon shipped" />;
      case "delivered":
        return <FaCheckCircle className="status-icon delivered" />;
      default:
        return <span className="status-icon pending">⏳</span>;
    }
  };

  return (
    <div className="order-container">
      <h1 className="order-title">📦 My Orders</h1>

      {orderList.length === 0 ? (
        <p className="empty-orders">You have no orders yet 😢</p>
      ) : (
        <div className="order-items">
          {orderList.map(order => (
            <div key={order.id} className="order-item animate-item">
              <div className="order-info">
                <h2>Order #{order.id}</h2>
                <p>Date: {order.date}</p>
                <p>Total: ${order.total.toFixed(2)}</p>
                <p>Status: <span className={`status-text ${order.status}`}>{order.status}</span></p>
              </div>
              <div className="order-status">
                {getStatusIcon(order.status)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Order;
