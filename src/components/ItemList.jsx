import { Link } from "react-router-dom";

function ItemList({ productos }) {
  return (
    <div>
      {productos.map((item) => (
        <div key={item.id}>
          <h3>{item.nombre}</h3>
          <p>Precio: ${item.precio}</p>
          <Link to={`/producto/${item.id}`}>Ver detalle</Link>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default ItemList;
