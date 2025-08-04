const Brief = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return <h3>Total: ${total}</h3>;
};

export default Brief;

