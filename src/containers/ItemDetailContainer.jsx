import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

function ItemDetailContainer() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ref = doc(db, "productos", id);

    getDoc(ref).then((snapshot) => {
      if (snapshot.exists()) {
        setProducto({ id: snapshot.id, ...snapshot.data() });
      } else {
        setProducto(null);
      }
      setLoading(false);
    });
  }, [id]);

  if (loading) return <p>Cargando producto...</p>;
  if (!producto) return <p>Producto no encontrado</p>;

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <img 
        src={producto.imagen} 
        alt={producto.nombre} 
        style={{ width: "300px", borderRadius: "10px" }}
      />
      <h2>{producto.nombre}</h2>
      <p>Categoría: {producto.categoria}</p>
      <p>Precio: ${producto.precio}</p>
    </div>
  );
}

export default ItemDetailContainer;
