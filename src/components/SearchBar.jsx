// src/components/SearchBar.jsx
import React from "react";

export default function SearchBar({ value, onChange, placeholder = "Buscar..." }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => {
          // DEBUG: quita el console.log después de probar
          console.log("SearchBar onChange ->", e.target.value);
          onChange(e.target.value);
        }}
        className="search-input"
        aria-label="buscar"
      />
      <button type="button">🔍</button>
    </div>
  );
}
