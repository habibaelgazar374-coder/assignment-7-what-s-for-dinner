var recipes = [
  {
    name: "Classic Beef Burger",
    image: "./images/burger.avif",
    category: "American",
    level: "Easy",
    rating: 4.6,
    reviews: 421,
    description: "Juicy homemade burger with all the fixings",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Divide the beef into 4 patties.",
      "Season with salt and pepper.",
      "Cook 4-5 minutes per side.",
      "Add cheese and cover to melt.",
      "Toast the buns and assemble.",
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg",
    },
    tips: [
      "Don't press down on burgers while cooking",
      "Make an indent in the center",
      "Let patties rest before serving",
    ],
  },

  {
    name: "Mediterranean Quinoa Bowl",
    image: "./images/tikka.avif",
    category: "Mediterranean",
    level: "Easy",
    rating: 4.5,
    reviews: 156,
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    prepTime: 20,
    cookTime: 35,
    servings: 2,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse and cook the quinoa.",
      "Chop the vegetables.",
      "Arrange everything in a bowl.",
      "Drizzle with tahini dressing.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "15g",
      carbs: "52g",
      fat: "20g",
      fiber: "8g",
      sodium: "480mg",
    },
    tips: ["Rinse quinoa to remove bitterness", "Let it cool before mixing"],
  },

  {
    name: "Caprese Sandwich",
    image: "./images/caprese.avif",
    category: "Italian",
    level: "Easy",
    rating: 4.5,
    reviews: 189,
    description: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    prepTime: 10,
    cookTime: 5,
    servings: 2,
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice the bread in half.",
      "Spread the pesto.",
      "Layer mozzarella, tomato and basil.",
      "Add balsamic glaze and toast lightly.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "24g",
      carbs: "45g",
      fat: "28g",
      fiber: "3g",
      sodium: "780mg",
    },
    tips: ["Use ripe tomatoes", "Serve immediately"],
  },

  {
    name: "Vegetable Curry",
    image: "./images/curry.avif",
    category: "Asian",
    level: "Easy",
    rating: 4.6,
    reviews: 289,
    description: "Hearty vegetarian curry with coconut milk",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Fry the onion and garlic.",
      "Add the curry powder.",
      "Add vegetables, chickpeas and coconut milk.",
      "Simmer until tender, then add spinach.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "12g",
      carbs: "48g",
      fat: "22g",
      fiber: "11g",
      sodium: "560mg",
    },
    tips: ["Cut vegetables to the same size", "It tastes better the next day"],
  },

  {
    name: "Shrimp Scampi",
    image: "./images/shrimp.avif",
    category: "Seafood",
    level: "Easy",
    rating: 4.8,
    reviews: 356,
    description: "Garlicky shrimp in white wine butter sauce",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Boil the linguine.",
      "Cook garlic in butter and oil.",
      "Add shrimp until pink.",
      "Add the liquids and toss with pasta.",
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbs: "65g",
      fat: "26g",
      fiber: "3g",
      sodium: "850mg",
    },
    tips: ["Don't overcook the shrimp", "Save some pasta water"],
  },

  {
    name: "Margherita Pizza",
    image: "./images/pizza.avif",
    category: "Italian",
    level: "Intermediate",
    rating: 4.9,
    reviews: 512,
    description: "Classic Italian pizza with fresh mozzarella and basil",
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let the dough rise.",
      "Stretch it into a circle.",
      "Add sauce and mozzarella.",
      "Bake in a very hot oven, then add basil.",
    ],
    nutrition: {
      calories: "720 kcal",
      protein: "32g",
      carbs: "78g",
      fat: "30g",
      fiber: "4g",
      sodium: "1100mg",
    },
    tips: ["Preheat the oven well", "Don't add too much sauce"],
  },
  {
    name: "French Onion Soup",
    image: "./images/onion-soup.avif",
    category: "Mediterranean",
    level: "Intermediate",
    rating: 4.7,
    reviews: 267,
    description: "Rich beef broth with caramelized onions and melted cheese",
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Cook the onions in butter until caramelized.",
      "Add the liquids, bay leaves and thyme.",
      "Simmer the soup.",
      "Top with bread and cheese, then broil.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbs: "38g",
      fat: "26g",
      fiber: "4g",
      sodium: "1200mg",
    },
    tips: ["Caramelize the onions slowly", "Use oven-safe bowls"],
  },

  {
    name: "Chicken Tikka Masala",
    image: "./images/photo-1565557623262-b51c2513a641.avif",
    category: "Asian",
    level: "Intermediate",
    rating: 4.7,
    reviews: 389,
    description: "Rich and creamy Indian curry with tender chicken pieces",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate the chicken in yogurt and paste.",
      "Cook the chicken until browned.",
      "Fry onion, garlic and ginger.",
      "Add tomatoes, cream and chicken, then simmer.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "40g",
      carbs: "18g",
      fat: "38g",
      fiber: "4g",
      sodium: "790mg",
    },
    tips: ["Marinate for at least one hour", "Serve with rice or naan"],
  },

  {
    name: "Thai Green Curry",
    image: "./images/thai-curry.avif",
    category: "Asian",
    level: "Intermediate",
    rating: 4.7,
    reviews: 312,
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Fry the curry paste.",
      "Add the coconut milk.",
      "Add chicken and vegetables.",
      "Season and finish with basil.",
    ],
    nutrition: {
      calories: "460 kcal",
      protein: "26g",
      carbs: "20g",
      fat: "32g",
      fiber: "6g",
      sodium: "980mg",
    },
    tips: ["Don't boil the coconut milk too hard", "Add basil at the end"],
  },
];

var lastIndex = 0;

function changeRecipe() {
  var index = Math.floor(Math.random() * recipes.length);

  while (index == lastIndex) {
    index = Math.floor(Math.random() * recipes.length);
  }

  lastIndex = index;

  document.getElementById("mealName").innerHTML = recipes[index].name;
  document.getElementById("mealDesc").innerHTML = recipes[index].description;
  document.getElementById("mealImg").src = recipes[index].image;
  document.getElementById("mealRating").innerHTML = recipes[index].rating;
  document.getElementById("mealReviews").innerHTML = recipes[index].reviews;
  document.getElementById("prep").innerHTML = recipes[index].prepTime;
  document.getElementById("cook").innerHTML = recipes[index].cookTime;
  document.getElementById("servings").innerHTML = recipes[index].servings;
  document.getElementById("level").innerHTML = recipes[index].level;
  document.getElementById("category").innerHTML = recipes[index].category;
  document.getElementById("calories").innerHTML =
    recipes[index].nutrition.calories;
  document.getElementById("protein").innerHTML =
    recipes[index].nutrition.protein;
  document.getElementById("carbs").innerHTML = recipes[index].nutrition.carbs;
  document.getElementById("fat").innerHTML = recipes[index].nutrition.fat;
  document.getElementById("fiber").innerHTML = recipes[index].nutrition.fiber;
  document.getElementById("sodium").innerHTML = recipes[index].nutrition.sodium;

  // Warning
  var total = recipes[index].prepTime + recipes[index].cookTime;

  document.getElementById("warning").innerHTML = "";

  if (total > 45) {
    document.getElementById("warning").innerHTML =
      `<div class="alert alert-danger">Extended Preparation Time </br>

This recipe requires more than 45 minutes to prepare. Plan accordingly!</div>`;
  }

  var text = "";
  var i = 0;
  while (i < recipes[index].ingredients.length) {
    text = text + `<li>${recipes[index].ingredients[i]}</li>`;
    i++;
  }
  document.getElementById("ingList").innerHTML = text;

  text = "";
  i = 0;
  while (i < recipes[index].instructions.length) {
    text = text + `<li>${recipes[index].instructions[i]}</li>`;
    i++;
  }
  document.getElementById("stepList").innerHTML = text;

  text = "";
  i = 0;
  while (i < recipes[index].tips.length) {
    text =
      text +
      `<div class="tip"><i class="fa-solid fa-circle-check"></i> ${recipes[index].tips[i]}</div>`;
    i++;
  }
  document.getElementById("tips").innerHTML = text;
}
