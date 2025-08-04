import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Brief from "./Brief";

const Checkout = () => {
  const { cart } = useContext(CartContext);

  return (
    <div>
      <h2>Resumen de Compra</h2>
      {cart.map((item, index) => (
        <div key={index}>
          {item.name} x {item.quantity}
        </div>
      ))}
      <Brief cart={cart} />
    </div>
  );
};

export default Checkout;

