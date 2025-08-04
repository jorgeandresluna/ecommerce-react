import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const AddItemButton = ({ product, quantity }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <button onClick={() => addToCart(product, quantity)}>
      Agregar al carrito
    </button>
  );
};

export default AddItemButton;

