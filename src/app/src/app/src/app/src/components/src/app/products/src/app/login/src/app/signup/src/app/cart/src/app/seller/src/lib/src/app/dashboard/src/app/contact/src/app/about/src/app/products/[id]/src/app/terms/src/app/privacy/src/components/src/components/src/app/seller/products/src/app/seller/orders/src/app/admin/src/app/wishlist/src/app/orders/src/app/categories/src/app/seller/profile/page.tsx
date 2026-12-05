
"use client";

import { useState } from "react";

export default function SellerProfile() {
  const [storeName, setStoreName] = useState("");
  const [description, setDescription] = useState("");

  function saveProfile() {
    alert("Profile form saved locally for now.");
  }

  return (
    <main>
      <h1>Seller Profile</h1>

      <input
        type="text"
        placeholder="Store Name"
        value={storeName}
        onChange={(e) => setStoreName(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="About Your Store"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={saveProfile}>
        Save Profile
      </button>
    </main>
  );
}
