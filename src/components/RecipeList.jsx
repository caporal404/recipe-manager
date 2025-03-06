/* eslint-disable react/prop-types */
import Recipe from './Recipe';
import '../styles/RecipeList.css';

const RecipeList = ({ data = [], onDeleteRecipe = f => f }) => {
    if (!data.length) return <div className='no-recipe'>Aucune recette disponible</div> 
    return (
        <div className="recipe-list">
            {
                data.map((recipe, index) => (
                    <Recipe key={index} data={recipe} onDelete={index => onDeleteRecipe(index)} />
                ))
            }
        </div>
    )
}

export default RecipeList;