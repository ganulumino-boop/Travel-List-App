import { useState } from "react";
import "./index.css";
import Form from "./Components/Form.jsx";
import Logo from "./Components/Logo.jsx";
import PackingList from "./Components/PackingList.jsx";
import Stats from "./Components/Stats.jsx";

function App() {
  let [items, setItems] = useState([]);

  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }

  function handleDeleteItems(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function toggleItem(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  }

  function handleClear() {
    const confirmed = window.confirm(
      "Are you sure you want to delete all items?",
    );

    if (confirmed) {
      setItems([]);
    } else return;
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItems={handleDeleteItems}
        onToggleItems={toggleItem}
        handleClear={handleClear}
      />
      <Stats length={items} />
    </div>
  );
}

export default App;
