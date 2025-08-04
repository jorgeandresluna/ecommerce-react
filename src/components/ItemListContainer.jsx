import ItemList from "./ItemList";

const ItemListContainer = ({ greeting }) => (
  <div>
    <h2>{greeting}</h2>
    <ItemList />
  </div>
);

export default ItemListContainer;
