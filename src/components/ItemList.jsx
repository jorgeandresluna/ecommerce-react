import Item from "./Item";

const mockProducts = [
  { id: 1, name: "Producto 1", price: 100 },
];

const ItemList = () => (
  <div>
    {mockProducts.map((product) => (
      <Item key={product.id} product={product} />
    ))}
  </div>
);

export default ItemList;
