import { useState } from "react";
import '../styles/App.css';
import RecipesForm from "./RecipesForm";
import RecipesContainer from "./RecipesContainer";


function App() {
  // Liste des recettes
  const [recipes, setRecipes] = useState([]); 

  return (
    <div className="App">
      <RecipesForm recipes={recipes} setRecipes={setRecipes} />
      <RecipesContainer recipes={recipes} setRecipes={setRecipes} />
    </div>
  );
}

export default App;
