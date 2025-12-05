# 🍽️ MealFinder – Dynamic Recipe Website

MealFinder is a dynamic and responsive web application that allows users to search, explore, and discover meals using **TheMealDB API**.  
Built using **HTML, CSS, and JavaScript**, this project demonstrates API integration, DOM manipulation, responsive UI design, and GitHub Pages deployment.

---

## 🚀 Features

### 🔍 Search Meals by Name
Users can search for meals using keywords (e.g., “chicken”, “pasta”, “rice”).

### 🎲 Discover a Random Meal
A button instantly loads a completely random meal with full details.

### 🍱 Browse Meal Cards
Search results and random meals are displayed as clean, responsive cards.

### 📄 Meal Details Page
Clicking a meal opens a dedicated details page showing:

- Meal Image  
- Meal Name  
- Category  
- Area  
- Ingredients & Measurements  
- Full Cooking Instructions  

Includes a **Back button** for easy navigation.

### 🖼️ Carousel Home Section
The homepage includes a full-screen hero carousel with:

- *MealFinder* title  
- Search bar  
- Random meal button

You can replace the carousel images in the `/images` folder.

---

## 🛠️ Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript (Vanilla JS)**
- **TheMealDB API**
- **GitHub Pages (Deployment)**

---

## 🌐 API Used

### TheMealDB API (Free)
All data is fetched from the following endpoints:

- Search Meal  
  `https://www.themealdb.com/api/json/v1/1/search.php?s=meal_name`

- Random Meal  
  `https://www.themealdb.com/api/json/v1/1/random.php`

- Lookup Meal by ID  
  `https://www.themealdb.com/api/json/v1/1/lookup.php?i=id`

No API key is required.

---

## 📂 Project Structure

mealfinder/
│── index.html
│── meal.html
│
├── css/
│ └── style.css
│
├── js/
│ ├── script.js
│ └── meal-details.js
│
└── images/
└── (carousel images)


---

## 📦 How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/mealfinder.git
2. Open the folder:
  cd mealfinder
3. Open index.html in your browser.

🚀 Deployment (GitHub Pages)

Push your project to a GitHub repository.

Go to:
Settings → Pages

Select the branch:
main
and folder:
/root

Click Save.

✨ Author

Created by Yasiru Perera
Developed as a web development and API integration project.
