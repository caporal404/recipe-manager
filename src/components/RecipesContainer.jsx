/* eslint-disable react/prop-types */
import Recipe from './Recipe';
import '../styles/RecipesContainer.css';

const RecipesContainer = ({ data = [], onDeleteRecipe = f => f }) => {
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