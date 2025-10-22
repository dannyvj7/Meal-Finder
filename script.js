const form = document.querySelector("form");
const magnifier = document.querySelector(".fa-magnifying-glass");
const input = document.querySelector(".input");
const title = document.querySelector(".title");
const info = document.querySelector(".info");
const img = document.querySelector(".img");
const ingredientsOutput = document.querySelector(".ingredients");

form.addEventListener("submit", searchMeal);
magnifier.addEventListener("click", searchMeal);

async function searchMeal(e) {
  e.preventDefault();

  const showMealInfo = (meal) => {
    const { strMeal, strMealThumb, strInstructions } = meal;
    title.textContent = strMeal;
    img.style.background = `url(${strMealThumb})`;
    info.textContent = strInstructions;

    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
      if (meal[`strIngredient${i}`]) {
        ingredients.push(
          `${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`
        );
      } else {
        break;
      }
    }

    const html = `
    <span>${ingredients
      .map((ing) => `<li class= 'ing'>${ing}</li>`)
      .join(" ")}</span>`;

    ingredientsOutput.innerHTML = html;
  };

  //   Fetch Data
  const fetchMealData = async (val) => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${val}`
    );
    const { meals } = await response.json();
    return meals;
  };

  //   Get user value
  const val = input.value.trim();

  if (val) {
    const meals = await fetchMealData(val);

    if (!meals) {
      alert("Meal not found :(");
      return;
    }
    meals.forEach(showMealInfo);
  } else {
    alert("Please try searching for meal :)");
  }
}
