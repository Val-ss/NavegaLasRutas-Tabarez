import './ItemListContainer.css';
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";

function ItemListContainer() {
  const [productos, setProductos] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const productosRef = collection(db, "productos");

    const q = categoryId 
      ? query(productosRef, where("categoria", "==", categoryId))
      : productosRef;

    getDocs(q).then((res) => {
      const docs = res.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      console.log("PRODUCTOS TRAIDOS:", docs); 
      setProductos(docs);
      setProductos(docs);
    });
  }, [categoryId]);

  return (
    <div className="product-grid">
      {productos.map((prod) => (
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
