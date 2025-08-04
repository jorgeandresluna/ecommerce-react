import ItemDetailContainer from "./ItemDetailContainer";

const Item = ({ product }) => (
  <div>
    <h3>{product.name}</h3>
    <p>${product.price}</p>
    <ItemDetailContainer product={product} />
  </div>
);

export default Item;
