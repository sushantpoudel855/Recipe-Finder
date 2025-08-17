import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function RecipeList() {
  const [search, setSearch] = useState("");
  const filtered = recipes.filter(r =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search recipes…"
      />
      {filtered.map(r => (
        <div key={r.id}>
          <h3>{r.title}</h3>
          <Link to={`/recipe/${recipe.id}`}>View Recipe
             
          </Link>
        </div>
      ))}
    </>
  );
}
