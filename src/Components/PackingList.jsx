import React from "react";
import Items from "./Items.jsx";

function PackingList({ items, onDeleteItems, onToggleItems, handleClear }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Items
            item={item}
            key={item.id}
            onDeleteItems={onDeleteItems}
            onToggleItems={onToggleItems}
          />
        ))}
      </ul>

      <div className="actions">
        <button onClick={handleClear}>Clear Items</button>
      </div>
    </div>
  );
}

export default PackingList;
