import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../firebase"; 
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CheckoutForm() {
  const { cart, totalPrice, clearCart } = useCart();

  const [buyer, setBuyer] = useState({
    nombre: "",
    email: "",
    telefono: ""
  });

  const [orderId, setOrderId] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setBuyer({
      ...buyer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const order = {
      buyer,
      items: cart,
      total: totalPrice(),
      date: Timestamp.now()
    };

    try {
      const ordersRef = collection(db, "orders");
      const docRef = await addDoc(ordersRef, order);
      setOrderId(docRef.id);
      clearCart();

      setTimeout(() => {
        navigate("/");
      }, 3000);

    } catch (error) {
      console.error("Error al crear la orden:", error);
    }
  };

  return (
    <div className="checkout-container">
      <h2>Finalizar compra</h2>

      {orderId ? (
        <div>
          <h3>¡Gracias por tu compra!</h3>
          <p>Tu número de orden es:</p>
          <strong>{orderId}</strong>
        </div>
      ) : (
        <form className="checkout-form" onSubmit={handleSubmit}>
          
          <label>Nombre:</label>
          <input 
            type="text" 
            name="nombre" 
            value={buyer.nombre} 
            onChange={handleChange} 
            required
          />

          <label>Email:</label>
          <input 
            type="email" 
            name="email" 
            value={buyer.email} 
            onChange={handleChange} 
            required
          />

          <label>Teléfono:</label>
          <input 
            type="text" 
            name="telefono" 
            value={buyer.telefono} 
            onChange={handleChange} 
            required
          />

          <button type="submit" className="btn-confirmar">
            Confirmar compra
          </button>

        </form>
      )}
    </div>
  );
}
