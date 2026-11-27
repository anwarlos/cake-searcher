'use strict';

const cakeRecipes = require("./cake-recipes.json");
const prompt = require("prompt-sync")({ sigint: true });

// Your functions here

const getUniqueAuthors = (recipes) => {
  const authors = [];
  recipes.forEach((recipe) => {
    if (!authors.includes(recipe.Author)) {
      authors.push(recipe.Author);
    }
  });
  return authors;
};

const printRecipeNames = (recipes) => {
  if (recipes.length === 0) {
    console.log("No recipes found.");
    return;
  }
  recipes.forEach(({ Name }) => console.log(Name));
};

const getRecipesByAuthor = (recipes, author) =>
  recipes.filter((recipe) => recipe.Author.toLowerCase() === author.toLowerCase());

const getRecipesByIngredient = (recipes, ingredient) =>
  recipes.filter((recipe) =>
    recipe.Ingredients.some((item) => item.toLowerCase().includes(ingredient.toLowerCase()))
  );

const getRecipeByName = (recipes, name) => {
  const recipe = recipes.find((recipe) => recipe.Name.toLowerCase().includes(name.toLowerCase()));
  return recipe || null;
};

const getAllIngredients = (recipes) =>
  recipes.reduce((ingredients, recipe) => [...ingredients, ...recipe.Ingredients], []);

let savedRecipes = [];

// Part 2

const displayMenu = () => {
  console.log("\nRecipe Management System Menu:");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe names by Author");
  console.log("3. Show Recipe names by Ingredient");
  console.log("4. Get Recipe by Name");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");
  const choice = prompt("Enter a number (1-5) or 0 to exit: ");
  const number = parseInt(choice);
  // Only accept a plain number: "1abc" or "" is an invalid choice (-1)
  if (String(number) !== choice.trim()) {
    return -1;
  }
  return number;
}


let choice;

do {
  choice = displayMenu();

  switch (choice) {
    case 1:
      console.log(getUniqueAuthors(cakeRecipes));
      break;
    case 2: {
      const author = prompt("Enter the name of the author: ").trim();
      if (author === "") {
        console.log("Please enter the name of an author.");
        break;
      }
      printRecipeNames(getRecipesByAuthor(cakeRecipes, author));
      break;
    }
    case 3: {
      const ingredient = prompt("Enter an ingredient: ").trim();
      if (ingredient === "") {
        console.log("Please enter an ingredient.");
        break;
      }
      printRecipeNames(getRecipesByIngredient(cakeRecipes, ingredient));
      break;
    }
    case 4: {
      const name = prompt("Enter the name of the recipe: ").trim();
      if (name === "") {
        console.log("Please enter the name of a recipe.");
        break;
      }
      const recipe = getRecipeByName(cakeRecipes, name);
      if (recipe === null) {
        console.log("No recipe found.");
        break;
      }
      console.log(recipe);
      const answer = prompt("Do you want to save the ingredients of this recipe? (y/n): ");
      if (answer.trim().toLowerCase() === "y") {
        savedRecipes = [...savedRecipes, recipe];
        console.log(`"${recipe.Name}" is saved.`);
      }
      break;
    }
    case 5:
      if (savedRecipes.length === 0) {
        console.log("No saved recipes yet. Save a recipe with option 4 first.");
      } else {
        console.log(getAllIngredients(savedRecipes));
      }
      break;
    case 0:
      console.log("Exiting...");
      break;
    default:
      console.log("Invalid input. Please enter a number between 0 and 5.");
  }
} while (choice !== 0);
