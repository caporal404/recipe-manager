/* eslint-disable react/prop-types */
import { useState } from 'react';
import '../styles/RecipesForm.css';

const RecipesForm = ({ onNewRecipe = f => f }) => {
    // Données de la recette en cours d'écriture
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [ingredients, setIngredients] = useState([]);
    const [steps, setSteps] = useState([]);
    
    return (
        <form>
            <label>Titre: 
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Nom de la recette"
                />
            </label>
            
            <label>Description: 
                <textarea
                    className="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Description de la recette"
                    rows={3}
                />
            </label>
            
            <label>Ingrédients: 
                <textarea
                    className="ingredients"
                    value={ingredients.join("\n")}
                    onChange={e => setIngredients(e.target.value.split("\n"))}
                    placeholder="Ingrédients de la recette"
                    rows={5}
                />
            </label>
            
            <label>Étapes: 
                <textarea
                    className="steps"
                    value={steps.join("\n")}
                    onChange={e => setSteps(e.target.value.split("\n"))}
                    placeholder="Étapes de la recette"
                    rows={5}
                />
            </label>
            
            <button onClick={e => {
                e.preventDefault();
                onNewRecipe(title, description, ingredients, steps);
                // Réinitialiser le champ description
                setTitle(""); 
                setDescription("");
                setSteps([]);
                setIngredients([]);
            }}>Ajouter</button>
        </form>
    )
}

export default RecipesForm;