function RecipeCard({ image, title, ingredients }) {   
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{ingredients}</p>
    </div>
  );
}
