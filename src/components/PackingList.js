import { useState } from "react";

function PackingList({ items, onDeleteItem, onUpdateItem, onClearList }) {
  // More Challenges 1: local state for the sort option (only this component needs it)
  const [sortBy, setSortBy] = useState("input");

  // Derived state: work out the sorted list from "items" instead of storing it in new state.
  // Make a copy with the spread syntax first, so the "items" state is never changed directly.
  let sortedItems = items;

  if (sortBy === "description") {
    sortedItems = [...items].sort((a, b) => (a.description < b.description ? -1 : 1));
  }

  if (sortBy === "packed") {
    sortedItems = [...items].sort((a, b) => Number(a.packed) - Number(b.packed));
  }

  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            item={item}
            key={item.id}
            onDeleteItem={onDeleteItem}
            onUpdateItem={onUpdateItem}
          />
        ))}
      </ul>

      <div className="actions">
        {/* Controlled <select>: the value comes from state, onChange updates the state */}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>

        <button onClick={onClearList}>Clear list</button>
      </div>
    </div>
  );
}

function Item({ item, onDeleteItem, onUpdateItem }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onUpdateItem(item.id)}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.description} ({item.quantity})
      </span>
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </li>
  );
}

export default PackingList;
