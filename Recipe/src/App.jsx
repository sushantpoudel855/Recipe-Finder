import React, { useState } from "react";
import { Routes, Route, Link, useParams } from "react-router-dom";
import "./App.css";

const recipes = [
  {
    id: 1,
    image:
      "https://img.taste.com.au/mdKxKxoR/taste/2016/11/chicken-momos-with-tomato-achar-46671-1.jpeg",
    title: "Chicken Momo",
    ingredients: "Flour, Chicken Keema, Spices, Onion, Garlic",
    instructions: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ratione possimus necessitatibus aliquid mollitia odio doloremque, sit temporibus aspernatur inventore soluta, maxime ipsum fuga. Esse neque qui excepturi possimus. Veniam, perferendis!",
  },
  {
    id: 2,
    image:
      "https://media.hellofresh.com/f_auto,fl_lossy,q_auto,w_1200/hellofresh_s3/image/chicken-chow-mein-b92745e3-5c6662e3.jpg",
    title: "Chicken Chowmein",
    ingredients: "Noodles, Chicken, Spices, Onion, Garlic, Cabbage",
    instructions: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia minus inventore cupiditate doloremque adipisci molestiae qui maxime, aliquam rerum sit cum accusantium, consequatur ipsa, ad minima pariatur. Delectus, mollitia debitis!",
  },
  {
    id: 3,
    image:
      "https://images.immediate.co.uk/production/volatile/sites/30/2025/04/Crispiest-buttermilk-fried-chicken-burgers-90854e5.jpg",
    title: "Chicken Burger",
    ingredients:
      "Burger Buns, Chicken, Tomatoes, Cucumber, Cheese, Sauces",
    instructions: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis consequatur, repellat soluta excepturi error praesentium perspiciatis consequuntur, recusandae debitis rerum tempore sed sapiente, eum provident est veniam quia reprehenderit doloribus?",
  },
  {
    id: 4,
    image:
      "https://cdn.loveandlemons.com/wp-content/uploads/2022/09/oatmeal-pancakes.jpg",
    title: "Pancakes",
    ingredients: "Flour, Eggs, Milk, Sugar, Butter, Baking Powder",
    instructions: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Architecto quaerat nemo voluptate itaque at ipsum veritatis laboriosam eligendi corporis est reprehenderit sequi voluptas ipsam et eveniet optio rerum, amet officiis?",
  },
  {
    id: 5,
    image:
      "https://cicili.tv/wp-content/uploads/2024/08/Chicken-Fried-Rice-Small-2-1200x900.jpg",
    title: "Chicken Fried Rice",
    ingredients: "Rice, Chicken, Onion, Cabbage, Carrot, Soy Sauce, Spices",
    instructions: "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consectetur perferendis dolor dolores modi, ratione vitae! Accusamus quia possimus, officiis, enim maxime deserunt accusantium a expedita, quis obcaecati esse illum aspernatur!",
  },
  {
    id: 6,
    image:
      "https://ichef.bbci.co.uk/food/ic/food_16x9_1600/recipes/chicken_curry_61994_16x9.jpg",
    title: "Chicken Curry",
    ingredients: "Chicken, Onion, Tomatoes, Ginger, Garlic, Spices",
    instructions: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, itaque. Totam esse voluptas atque voluptates iusto ipsa vitae quaerat repellendus sequi. Repellendus quo voluptates facilis perferendis, ipsa vel qui dicta?",
  },
  {
    id: 7,
    image:
      "https://www.sidechef.com/recipe/6df5d24c-24a1-417a-b317-f83d949447fc.jpg?d=1408x1120",
    title: "Chicken Biryani",
    ingredients: "Chicken, Basmati Rice, Yogurt, Ginger, Garlic, Onions, Spices",
    instructions: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat itaque placeat aut aspernatur expedita vel explicabo harum suscipit eum accusantium corporis quae laudantium eius, provident ullam vitae, voluptatibus ratione sequi.",
  },
  {
    id: 8,
    image:
      "https://www.pureindianfoods.com/cdn/shop/articles/indian-samosas-recipe.webp?v=1728682315",
    title: "Samosa",
    ingredients: "Flour, Onion, Potatoes, Ginger, Garlic, Spices",
    instructions: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore quos expedita officiis. Suscipit fugiat, ratione doloremque obcaecati corrupti blanditiis quia? Explicabo illo, eos enim voluptatem asperiores ullam debitis nam dolores!",
  },
];

function RecipeList() {
  const [search, setSearch] = useState("");
  const filtered = recipes.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <div className="content">
        <h1>🍴 Recipe Finder</h1>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="recipe-container">
          {filtered.map((recipe) => (
            <div key={recipe.id} className="recipe-card">
              
              {/* ✅ Wrapped image in image-wrapper */}
              <div className="image-wrapper">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="recipe-image"
                />
              </div>

              <div className="card-body">
                <h3>{recipe.title}</h3>
                <p>{recipe.ingredients}</p>
                <Link to={`/recipes/${recipe.id}`}>
                  <button className="recipe-btn">View Recipe</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === Number(id));

  if (!recipe) {
    return (
      <div className="app">
        <div className="content">
          <p>Recipe not found.</p>
          <Link to="/">
            <button>Back to All Recipes</button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="content">
        <h1>{recipe.title}</h1>
        <img src={recipe.image} alt={recipe.title} />
        <h2>Ingredients</h2>
        <p>{recipe.ingredients}</p>
        <h2>Instructions</h2>
        <p>{recipe.instructions}</p>
        <Link to="/">
          <button>Back to All Recipes</button>
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RecipeList />} />
      <Route path="/recipes/:id" element={<RecipeDetail />} />
    </Routes>
    // <Router>
    //   <Routes>
    //     <Route path="/" element={<RecipeList />} />
    //     <Route path="/recipe/:id" element={<RecipeDetail />} />
    //   </Routes>
    // </Router>
  );
}
