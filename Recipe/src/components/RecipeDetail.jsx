import React from "react";
import { useParams, Link } from "react-router-dom";

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find(r => r.id === Number(id));

  if (!recipe) return <p>Recipe not found.</p>;
  return (
    <div>
      <h1>{recipe.title}</h1>
      <p>{recipe.instructions}</p>
      <Link to="/"><button>Back</button></Link>
    </div>
  );
}
