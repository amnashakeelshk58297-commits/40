"use client";

import { useState } from "react";

const items = ["Laptop", "Mobile", "Headphones", "Keyboard", "Mouse"];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>🔍 Search App</h1>

      <input
        placeholder="Search item..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", marginBottom: "20px" }}
      />

      {filteredItems.map((item, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}