import React from "react";
import { useState } from "react";

function Form({ onAddItems }) {
  let [description, setDescription] = useState("");
  let [option, setOption] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    let newItem = { description, option, packed: false, id: Date.now() };

    if (!description.trim()) {
      alert("Please Fill Out The Description");
      return;
    }

    onAddItems(newItem);

    setDescription("");
    setOption(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your trip?</h3>
      <select
        value={option}
        onChange={(e) => setOption(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button>Add</button>
    </form>
  );
}

export default Form;
