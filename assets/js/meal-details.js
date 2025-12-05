const mealId = new URLSearchParams(window.location.search).get("id");

fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`)
    .then(res => res.json())
    .then(data => displayMealDetails(data.meals[0]));

function displayMealDetails(meal) {
    document.getElementById("mealImg").src = meal.strMealThumb;
    document.getElementById("mealName").textContent = meal.strMeal;
    document.getElementById("mealCategory").textContent = "Category: " + meal.strCategory;
    document.getElementById("mealArea").textContent = "Area: " + meal.strArea;
    document.getElementById("mealInstructions").textContent = meal.strInstructions;

    const list = document.getElementById("ingredientList");

    for (let i = 1; i <= 20; i++) {
        const ingredient = meal[`strIngredient${i}`];
        const measure = meal[`strMeasure${i}`];

        if (ingredient && ingredient.trim() !== "") {
            const li = document.createElement("li");
            li.textContent = `${ingredient} - ${measure}`;
            list.appendChild(li);
        }
    }
}
