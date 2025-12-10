function getMeal() {
    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
        .then(res => res.json())
        .then(data => {
            const meal = data.meals[0];

            // Build the ingredients list
            let ingredients = "";
            for (let i = 1; i <= 20; i++) {
                const ing = meal[`strIngredient${i}`];
                const meas = meal[`strMeasure${i}`];

                if (ing && ing.trim() !== "") {
                    ingredients += `<li>${ing} - ${meas}</li>`;
                }
            }

            document.getElementById("meal").innerHTML = `
                <h2>${meal.strMeal}</h2>
                <img src="${meal.strMealThumb}" width="300">
                
                <h3>Ingredients:</h3>
                <ul>${ingredients}</ul>

                <h3>Instructions:</h3>
                <p>${meal.strInstructions}</p>
            `;
        })
        .catch(err => console.log("Error:", err));
}

// Load a meal on page start
getMeal();

