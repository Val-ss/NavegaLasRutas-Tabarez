import { useState } from "react";

function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial);

  function handleAdd() {
    if (count < stock) {
      setCount(count + 1);
    }
  }

  function handleSub() {
    if (count > 1) {
      setCount(count - 1);
    }
  }

  return (
    <div className="item-count">
      <div className="counter">
        <button onClick={handleSub} className="btn-counter">-</button>
        <span className="count">{count}</span>
        <button onClick={handleAdd} className="btn-counter">+</button>
      </div>

      <button 
        className="btn-agregar" 
        onClick={() => onAdd(count)}
        disabled={stock === 0}
      >
        Agregar al carrito
      </button>

      {stock === 0 && <p>Sin stock</p>}
    </div>
  );
}

export default ItemCount;
