export default function CartItem ({item}){
    return <div key={item?.productId} className="cart-item animate-item">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="cart-item-img"
                    />

                    <div className="cart-item-info">
                        <h2>{item.name}</h2>
                        <p className="cart-description">{item.description}</p>
                      <div className="cart-price-qty">
                        <p>${item.price.toFixed(2)}</p>
                        <div className="quantity-controls">
                          <button onClick={() => onUpdate(item,-1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => onUpdate(item,+1)}>+</button>
                        </div>
                        <div className="cart-price-qty">
                          <p  className="subtotal">
                              ${(item.price * item.quantity).toFixed(2)}
                          </p>  
                        </div>
                      </div>
                    </div>

                    <button
                      className="cart-remove"
                      onClick={() => onDelete(item.productId)}
                    >
                      x
                    </button>
                  </div>
}