let slideIndex = 0;
const slides = document.querySelectorAll(".carousel-img");

function showSlides() {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[slideIndex].classList.add("active");
    slideIndex = (slideIndex + 1) % slides.length;
}

setInterval(showSlides, 3500);

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const mealResults = document.getElementById("mealResults");
const discoverBtn = document.getElementById("discoverBtn");

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query === "") return;
    fetchMeals(query);
});

discoverBtn.addEventListener("click", () => {
    fetch("https://www.themealdb.com/api/json/v1/1/random.php")
        .then(res => res.json())
        .then(data => displayMeals(data.meals));
});

function fetchMeals(search) {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
        .then(res => res.json())
        .then(data => displayMeals(data.meals));
}

function displayMeals(meals) {
    mealResults.innerHTML = "";
    if (!meals) {
        mealResults.innerHTML = "<p>No results found</p>";
        return;
    }

    meals.forEach(meal => {
        const div = document.createElement("div");
        div.className = "meal-card";
        div.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
        `;
        div.onclick = () => {
            window.location.href = `meal.html?id=${meal.idMeal}`;
        };
        mealResults.appendChild(div);
    });
}
