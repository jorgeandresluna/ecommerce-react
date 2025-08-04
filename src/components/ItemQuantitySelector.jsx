import { useState } from "react";
import AddItemButton from "./AddItemButton";

const ItemQuantitySelector = ({ product }) => {
  const [quantity, setQuantity] = useState(1);

  return (
    <div>
      <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
      <span>{quantity}</span>
      <button onClick={() => setQuantity(q => q + 1)}>+</button>
      <AddItemButton product={product} quantity={quantity} />
    </div>
  );
};

export default ItemQuantitySelector;

