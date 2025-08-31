import React, { useState } from "react";
import RecipeForm from "./Recipeform.jsx";

function Dashboard({ onLogout }) {
  const [recipes, setRecipes] = useState([]);
  let currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const addRecipe = (newRecipe) => {
    setRecipes([...recipes, { ...newRecipe, favorite: false }]);
  };

  // Delete Recipe
  const deleteRecipe = (index) => {
    const updated = recipes.filter((_, i) => i !== index);
    setRecipes(updated);
  };

  // Toggle Favorite
  const toggleFavorite = (index) => {
    const updated = recipes.map((r, i) =>
      i === index ? { ...r, favorite: !r.favorite } : r
    );
    setRecipes(updated);
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header
        className="header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "15px 30px",
          background: "#fca311",
        }}
      >
        <h2 style={{ fontWeight: "bold", color: "#fff" }}>Recipe 🍲</h2>
        <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <button
            onClick={onLogout}
            style={{
              background: "#fff",
              border: "none",
              padding: "8px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              color: "#fca311",
              boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
            }}
          >
            Logout 👤
          </button>
        </nav>
      </header>

      {/* Orange Box with Recipe Form */}
      <div
        style={{
          textAlign: "center",
          padding: "40px 20px",
          background: "#fca311",
        }}
      >
        <h1 style={{ marginBottom: "20px", color: "#fff" }}>
          Welcome, {currentUser?.name} 👋
        </h1>
        <RecipeForm onAdd={addRecipe} />
      </div>

      {/* Recipes List Section */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "20px",
          padding: "30px",
          background: "#f5f6fa",
        }}
      >
        {recipes.length === 0 ? (
          <p style={{ fontSize: "18px", color: "#555" }}>
            No recipes yet. Add one above! 🍳
          </p>
        ) : (
          recipes.map((r, index) => (
            <div
              key={index}
              style={{
                background: "#fff",
                padding: "20px",
                borderRadius: "16px",
                width: "250px",
                textAlign: "center",
                boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.05)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "scale(1)")
              }
            >
              <h3 style={{ marginBottom: "10px", color: "#333" }}>{r.title}</h3>
              <p style={{ margin: "5px 0", color: "#666" }}>
                <b>Calories:</b> {r.calories} kcal
              </p>
              <p style={{ margin: "5px 0", color: "#666" }}>
                <b>Ingredients:</b> {r.ingredients}
              </p>
              <p style={{ margin: "5px 0", color: "#666" }}>
                <b>Instructions:</b> {r.instructions}
              </p>

              {/* Action Buttons */}
              <div style={{ marginTop: "15px", display: "flex", gap: "10px", justifyContent: "center" }}>
                <button
                  onClick={() => toggleFavorite(index)}
                  style={{
                    background: r.favorite ? "#ff4d6d" : "#eee",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    color: r.favorite ? "#fff" : "#333",
                  }}
                >
                  {r.favorite ? "❤️ Favorite" : "🤍 Favorite"}
                </button>
                <button
                  onClick={() => deleteRecipe(index)}
                  style={{
                    background: "#e63946",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    color: "#fff",
                  }}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
