import ItemQuantitySelector from "./ItemQuantitySelector";

const ItemDetail = ({ product }) => (
  <div>
    <h4>Detalle: {product.name}</h4>
    <ItemQuantitySelector product={product} />
  </div>
);

export default ItemDetail;
