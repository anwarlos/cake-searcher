# Cake Searcher — Recipe Management System

Winc Academy JavaScript Advanced project. It is a terminal menu to browse 161 cake recipes from `cake-recipes.json`:
- list all authors;
- find recipes by author, ingredient or name;
- save recipes and show all their ingredients.

## Run

```
npm install
node index.js
```

## AI usage

- `cake-recipes.json` and these parts of `index.js` are the official Winc starter code: lines 1–3, `displayMenu` (lines 46–61, except lines 55–60) and the `do...while`/`switch` with the `case 0` and `default` messages.
- These parts of `index.js` were written with an AI assistant (Claude Code), which also tested the program:
  - line 4 (`prompt-sync`);
  - the six functions and `savedRecipes` (lines 8–42);
  - the check for a plain number in `displayMenu` (lines 55–60);
  - the code inside `case 1` to `case 5` (lines 71–116).
