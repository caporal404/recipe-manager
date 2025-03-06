import { useState } from "react";
import '../styles/App.css';
import Section from './Section';
import AddRecipeForm from "./AddRecipeForm";
import RecipeList from "./RecipeList";


function App() {
  // Liste des recettes
  const [recipes, setRecipes] = useState([]); 

  // Ajouter une nouvelle recette
  const addRecipe = (title, description, ingredients, steps) => {
    if (title.trim() == "" || description.trim() == "" || steps == []) return;

    // On met a jout le tableau de recettes
    setRecipes([
      ...recipes, 
      { 
        title, 
        description, 
        ingredients : ingredients.filter(str => str.trim() != ""), 
        steps : steps.filter(str => str.trim() != "") 
      }
    ]);
    
    // On affiche les recettes
    showRecipes();
  };

  // Supprimer une recette
  const deleteRecipe = index => setRecipes(recipes.filter(i => i == index));

  // Afficher le formulaire
  const hideRecipes = () => {
    document.querySelector('#recipes-container').style.zIndex = 0;
    document.querySelector('#recipes-form').style.zIndex = 1;
  }

  // Afficher les recettes
  const showRecipes = () => {
    document.querySelector('#recipes-form').style.zIndex = 0;
    document.querySelector('#recipes-container').style.zIndex = 1;
  };

  return (
    <div className="App">
      <Section id='recipes-form' title='Gestionnaire de Recettes'>
        <AddRecipeForm onNewRecipe={addRecipe} />
        <a onClick={showRecipes}>Recettes<span>&gt;</span></a>
      </Section>
      <Section id='recipes-container' title={ recipes.length ? 'Mes recettes' : '' }>
        <RecipeList data={recipes} onDeleteRecipe={deleteRecipe} />
        <a onClick={hideRecipes}><span>&lt;</span>Acceuil</a>
      </Section>
    </div>
  );
}

export default App;
