import { useState } from "react";

export default function RecipeForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    ingredients: "",
    calories: "",
    instructions: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.ingredients) return;
    onAdd(form);
    setForm({ title: "", ingredients: "", calories: "", instructions: "" });
  };

  return (
    <div className="recipe-form">
      <h2>➕ Add Recipe</h2>
      <form onSubmit={handleSubmit}>
        <input 
          name="title"
          placeholder="Recipe Title"
          value={form.title}
          onChange={handleChange}
        />
        <textarea
          name="ingredients"
          placeholder="Ingredients"
          value={form.ingredients}
          onChange={handleChange}
        />
        <input
          name="calories"
          placeholder="Calories"
          value={form.calories}
          onChange={handleChange}
        />
        <textarea
          name="instructions"
          placeholder="Instructions"
          value={form.instructions}
          onChange={handleChange}
        />
        <button type="submit">
          Add Recipe
        </button>
      </form>
    </div>
  );
}
