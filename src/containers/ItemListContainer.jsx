import './ItemListContainer.css';
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import getProducts from "../data/productos";

function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const { categoryId } = useParams(); // <- Aquí recibimos "ropa" o "calzado"

  useEffect(() => {
    getProducts().then(res => {
      if (categoryId) {
        setProductos(res.filter(p => p.categoria === categoryId));
      } else {
        setProductos(res);
      }
    });
  }, [categoryId]);

  return (
    <div className="product-grid">
      {productos.map(prod => (
        <div key={prod.id} className="card">
          <img src={prod.imagen} alt={prod.nombre} className="product-img" />
          <h3>{prod.nombre}</h3>
          <p>${prod.precio}</p>
          <Link to={`/producto/${prod.id}`} className="btn-detalle">Ver detalle</Link>
        </div>
      ))}
    </div>
  );
}

export default ItemListContainer;
