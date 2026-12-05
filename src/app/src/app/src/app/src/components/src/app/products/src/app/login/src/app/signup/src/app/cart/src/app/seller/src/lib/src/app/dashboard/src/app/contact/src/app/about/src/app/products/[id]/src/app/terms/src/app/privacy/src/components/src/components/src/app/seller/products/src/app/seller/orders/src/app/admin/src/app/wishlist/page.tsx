
"use client";

import { useState } from "react";

export default function Wishlist() {
  const [items, setItems] = useState<string[]>([]);

  function addItem() {
    setItems([...items, "Sample Product"]);
  }

  return (
    <main>
      <h1>My Wishlist</h1>

      <button onClick={addItem}>
        Add Sample Product
      </button>

      <h2>Saved Products</h2>

      {items.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
