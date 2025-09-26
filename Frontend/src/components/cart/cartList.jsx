import CartItem from "./cartItem";

export default function CartList ({cart}){
    return <div className="cart-items-container">
            {cart?.items?.length === 0 ? (
              <p className="empty-cart">Your cart is empty 😢</p>
            ) : (
              <div className="cart-items">
                {cart?.items.map((item) => <CartItem item ={item} />)}
                </div>
              )}
          </div>








}