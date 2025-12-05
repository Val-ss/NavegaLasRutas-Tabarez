
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <h2>El carrito está vacío</h2>
        <Link to="/" className="btn-volver">Volver a comprar</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Tu carrito</h2>

      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">

            <img
              src={item.imagen}
              alt={item.nombre}
              className="cart-item-img"
            />

            <div className="cart-item-info">
              <h3>{item.nombre}</h3>
              <p>Categoría: {item.categoria}</p>
              <p>Precio unidad: ${item.precio}</p>
              <p>Cantidad: {item.quantity}</p>
              <p>Subtotal: ${item.precio * item.quantity}</p>

              <button
                className="btn-eliminar"
                onClick={() => removeFromCart(item.id)}
              >
                Eliminar
              </button>
            </div>

          </div>
        ))}
      </div>

      <h3 className="cart-total">Total: ${totalPrice()}</h3>

      <button className="btn-vaciar" onClick={clearCart}>
        Vaciar carrito
      </button>

      <Link to="/checkout" className="btn-checkout">
        Finalizar compra
      </Link>


      <Link to="/" className="btn-volver">Seguir comprando</Link>
    </div>
  );
}

export default Cart;
