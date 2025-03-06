/* eslint-disable react/prop-types */
import Recipe from './Recipe';
import '../styles/RecipesContainer.css';

const RecipesContainer = ({ data = [], onDeleteRecipe = f => f }) => {
    if (!data.length) return <div className='no-recipe'>Aucune recette disponible</div> 
    return (
        <div className="recipes">
            {
                data.map((recipe, index) => (
                    <Recipe key={index} data={recipe} onDelete={index => onDeleteRecipe(index)} />
                ))
            }
        </div>
    )
}

export default RecipesContainer;