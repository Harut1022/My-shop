export default function CartCheckout ({cart}){
    return <div className="cart-footer">
          <div className="footer-line"></div>
          <div className="footer-content">
            <h3>Total: ${cart.totalAmount?.toFixed(2)}</h3>
            <button
              className={`checkout-btn ${"checkout "? "checkout-active" : ""}`}
            >
              Checkout
            </button>
          </div>
        </div>




}