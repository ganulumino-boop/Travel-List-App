import React from "react";

function Stats({ length }) {
  const numPacked = length.filter((item) => item.packed).length;
  const numLength = length.length;
  const percentNum =
    numLength === 0 ? 0 : Math.round((numPacked / numLength) * 100);

  if (!length.length)
    return (
      <p className="stats">
        <em>Start Adding Items To Your List 🚀</em>
      </p>
    );
  else
    return (
      <footer className="stats">
        <em>
          {percentNum === 100
            ? "Your Ready To Go! ✈️"
            : `You have ${numLength} ${numLength <= 1 ? "item" : "items"} on your list,
        and you already packed ${numPacked} (${percentNum}%)`}
        </em>
      </footer>
    );
}

export default Stats;
