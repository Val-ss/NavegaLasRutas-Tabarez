import { useCart } from "../context/CartContext";
import ItemCount from "./ItemCount";
import { useState } from "react";
import { Link } from "react-router-dom";

function ItemDetail({ producto }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd(cantidad) {
    addToCart({ ...producto, quantity: cantidad });
    setAdded(true); 
  }

  return (
    <div className="item-detail">
      <img 
        src={producto.imagen} 
        alt={producto.nombre} 
        className="item-detail-img" 
      />

      <div className="item-detail-info">
        <h2>{producto.nombre}</h2>
        <p>Categoría: {producto.categoria}</p>
        <p>Precio: ${producto.precio}</p>

      
        {!added ? (
          <ItemCount 
            stock={10}  
            initial={1}
            onAdd={handleAdd}
          />
        ) : (
          <Link to="/cart" className="btn-agregar">
            Ir al carrito
          </Link>
        )}
      </div>
    </div>
  );
}

export default ItemDetail;
