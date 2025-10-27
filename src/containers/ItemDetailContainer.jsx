import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import getProducts from "../data/productos";

const ItemDetailContainer = () => {
  const { id } = useParams(); // 👈 acá capturás el id del producto
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    getProducts().then((res) => {
      const encontrado = res.find((prod) => prod.id === parseInt(id)); // 👈 lo busca por id
      setProducto(encontrado);
    });
  }, [id]);

  if (!producto) return <p>Cargando producto...</p>;

  return (
    <div>
      <h2>{producto.nombre}</h2>
      <p>Categoría: {producto.categoria}</p>
      <p>Precio: ${producto.precio}</p>
    </div>
  );
};

export default ItemDetailContainer;
