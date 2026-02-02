import React from "react";

export default function FilterBar({ categories = [], active, onChange }) {
  return (
    <div className="categoryRow">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`catBtn ${active === cat ? "active" : ""}`}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
