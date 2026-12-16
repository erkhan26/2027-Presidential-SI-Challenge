// Recipe database
const recipes = [
    {
        id: 1,
        name: "Fluffy Pancakes",
        category: "breakfast",
        time: 20,
        ingredients: ["eggs"],
        ingredientList: [
            "1 cup all-purpose flour",
            "2 tbsp sugar",
            "2 tsp baking powder",
            "1/2 tsp salt",
            "1 cup milk",
            "1 egg",
            "2 tbsp melted butter"
        ],
        image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Light and fluffy pancakes perfect for weekend breakfasts."
    },
    {
        id: 2,
        name: "Scrambled Eggs",
        category: "breakfast",
        time: 10,
        ingredients: ["eggs"],
        ingredientList: [
            "2 eggs",
            "1 tbsp butter",
            "2 tbsp milk",
            "Salt and pepper"
        ],
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Simple scrambled eggs that are perfect for busy mornings."
    },
    {
        id: 3,
        name: "Grilled Cheese Sandwich",
        category: "lunch",
        time: 15,
        ingredients: ["bread", "cheese"],
        ingredientList: [
            "2 slices bread",
            "2 slices cheese",
            "1 tbsp butter"
        ],
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Classic grilled cheese with crispy bread and melted cheese."
    },
    {
        id: 4,
        name: "Easy Garlic Pasta",
        category: "dinner",
        time: 15,
        ingredients: ["pasta", "cheese"],
        ingredientList: [
            "8 oz pasta",
            "2 cloves garlic",
            "2 tbsp olive oil",
            "1/4 cup grated parmesan cheese"
        ],
        image: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Simple pasta dish with garlic and parmesan cheese."
    },
    {
        id: 5,
        name: "Cheesy Quesadilla",
        category: "snack",
        time: 10,
        ingredients: ["cheese", "chicken"],
        ingredientList: [
            "1 large tortilla",
            "1/2 cup shredded cheese",
            "1/4 cup cooked chicken"
        ],
        image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Quick and cheesy quesadilla that's perfect for snacks."
    },
    {
        id: 6,
        name: "Vegetable Stir Fry",
        category: "dinner",
        time: 25,
        ingredients: ["rice", "vegetables", "chicken"],
        ingredientList: [
            "1 cup cooked rice",
            "1 cup mixed vegetables",
            "1/2 cup cooked chicken",
            "2 tbsp soy sauce"
        ],
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Healthy vegetable stir fry with your choice of protein."
    },
    {
        id: 7,
        name: "Fruit Smoothie",
        category: "snack",
        time: 5,
        ingredients: ["fruit"],
        ingredientList: [
            "1 cup frozen fruit",
            "1/2 cup yogurt",
            "1/2 cup milk"
        ],
        image: "https://images.unsplash.com/photo-1505576633757-0ac1084af824?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Refreshing fruit smoothie packed with vitamins."
    },
    {
        id: 8,
        name: "Fried Rice",
        category: "dinner",
        time: 20,
        ingredients: ["rice", "eggs", "vegetables"],
        ingredientList: [
            "2 cups cooked rice",
            "2 eggs",
            "1 cup mixed vegetables",
            "2 tbsp soy sauce"
        ],
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        description: "Easy fried rice with leftover rice and vegetables."
    },
    {
        id: 9,
        name: "French Toast",
        category: "breakfast",
        time: 15,
        ingredients: ["bread", "eggs"],
        ingredientList: [
            "4 slices bread",
            "2 eggs",
            "1/2 cup milk",
            "1 tsp cinnamon",
            "1 tbsp butter",
            "Maple syrup, for serving"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/French_toast_001.jpg/960px-French_toast_001.jpg",
        photo: {
            author: "Ocdp",
            license: "CC0",
            page: "https://commons.wikimedia.org/wiki/File:French_toast_001.jpg"
        },
        description: "Golden French toast with a hint of cinnamon, ready in about 15 minutes."
    },
    {
        id: 10,
        name: "Avocado Toast",
        category: "breakfast",
        time: 10,
        ingredients: ["bread", "vegetables"],
        ingredientList: [
            "2 slices bread",
            "1 ripe avocado",
            "1 tsp lemon juice",
            "Pinch of salt and pepper",
            "1/4 tsp red pepper flakes (optional)"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Avocado_toast_at_the_girl_%26_the_fig_-_Sarah_Stierch.jpg/960px-Avocado_toast_at_the_girl_%26_the_fig_-_Sarah_Stierch.jpg",
        photo: {
            author: "Sarah Stierch",
            license: "CC BY 4.0",
            page: "https://commons.wikimedia.org/wiki/File:Avocado_toast_at_the_girl_%26_the_fig_-_Sarah_Stierch.jpg"
        },
        description: "Creamy mashed avocado on toasted bread with a squeeze of lemon."
    },
    {
        id: 11,
        name: "Overnight Oats",
        category: "breakfast",
        time: 5,
        ingredients: ["fruit"],
        ingredientList: [
            "1/2 cup rolled oats",
            "1/2 cup milk",
            "1/4 cup yogurt",
            "1 tbsp honey",
            "1/2 cup berries"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Protein_overnight_oats.jpg/960px-Protein_overnight_oats.jpg",
        photo: {
            author: "Nervy8924",
            license: "CC BY-SA 4.0",
            page: "https://commons.wikimedia.org/wiki/File:Protein_overnight_oats.jpg"
        },
        description: "Mix everything in a jar the night before and wake up to breakfast."
    },
    {
        id: 12,
        name: "Chicken Wrap",
        category: "lunch",
        time: 15,
        ingredients: ["bread", "chicken", "vegetables"],
        ingredientList: [
            "1 large tortilla",
            "1/2 cup cooked chicken",
            "1/4 cup shredded lettuce",
            "1/4 cup shredded cheese",
            "2 tbsp ranch dressing"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Chicken_Shawarma_Wrap_-_Lavash_2024-09-11.jpg/960px-Chicken_Shawarma_Wrap_-_Lavash_2024-09-11.jpg",
        photo: {
            author: "Andy Li",
            license: "CC0",
            page: "https://commons.wikimedia.org/wiki/File:Chicken_Shawarma_Wrap_-_Lavash_2024-09-11.jpg"
        },
        description: "A crunchy, creamy chicken wrap that is easy to pack for lunch."
    },
    {
        id: 13,
        name: "Tuna Sandwich",
        category: "lunch",
        time: 10,
        ingredients: ["bread", "vegetables"],
        ingredientList: [
            "2 slices bread",
            "1 can tuna (5 oz), drained",
            "2 tbsp mayonnaise",
            "1/4 cup chopped celery",
            "2 lettuce leaves"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Tuna_sandwich.jpg/960px-Tuna_sandwich.jpg",
        photo: {
            author: "Le living and co",
            license: "CC BY 2.0",
            page: "https://commons.wikimedia.org/wiki/File:Tuna_sandwich.jpg"
        },
        description: "Classic tuna salad between two slices of bread, no cooking needed."
    },
    {
        id: 14,
        name: "Burrito Bowl",
        category: "lunch",
        time: 20,
        ingredients: ["rice", "beans", "vegetables"],
        ingredientList: [
            "1 cup cooked rice",
            "1/2 cup black beans, rinsed",
            "1/2 cup corn",
            "1/4 cup salsa",
            "1/4 cup shredded cheese",
            "1/4 avocado, sliced"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Burrito_Bowl_-_La_Casa_Restaurant_-_Sarah_Stierch_-_2021-09-29.jpg/960px-Burrito_Bowl_-_La_Casa_Restaurant_-_Sarah_Stierch_-_2021-09-29.jpg",
        photo: {
            author: "Missvain",
            license: "CC BY 4.0",
            page: "https://commons.wikimedia.org/wiki/File:Burrito_Bowl_-_La_Casa_Restaurant_-_Sarah_Stierch_-_2021-09-29.jpg"
        },
        description: "All the fillings of a burrito, piled into a colorful bowl."
    },
    {
        id: 15,
        name: "Spaghetti & Tomato Sauce",
        category: "dinner",
        time: 25,
        ingredients: ["pasta", "vegetables"],
        ingredientList: [
            "8 oz spaghetti",
            "1 can crushed tomatoes (14 oz)",
            "2 cloves garlic, minced",
            "1 tbsp olive oil",
            "1 tsp dried oregano",
            "Grated parmesan, for serving"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Liat_Portal_for_Foodie_Disorder_-_Spaghetti_with_Tomato_Sauce.jpg/960px-Liat_Portal_for_Foodie_Disorder_-_Spaghetti_with_Tomato_Sauce.jpg",
        photo: {
            author: "HaJunkiyada",
            license: "CC BY-SA 4.0",
            page: "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Spaghetti_with_Tomato_Sauce.jpg"
        },
        description: "A simple tomato sauce made from scratch while the pasta boils."
    },
    {
        id: 16,
        name: "Chicken Tacos",
        category: "dinner",
        time: 20,
        ingredients: ["chicken", "vegetables", "cheese"],
        ingredientList: [
            "4 small tortillas",
            "1 cup cooked shredded chicken",
            "1/2 cup diced tomatoes",
            "1/2 cup shredded lettuce",
            "1/2 cup shredded cheese",
            "1/4 cup salsa"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Chicken_Club_Tacos%2C_Chilis_%288428054670%29.jpg/960px-Chicken_Club_Tacos%2C_Chilis_%288428054670%29.jpg",
        photo: {
            author: "Jim G",
            license: "CC BY 2.0",
            page: "https://commons.wikimedia.org/wiki/File:Chicken_Club_Tacos,_Chilis_(8428054670).jpg"
        },
        description: "Warm tortillas filled with chicken, fresh veggies, and cheese."
    },
    {
        id: 17,
        name: "Bean Chili",
        category: "dinner",
        time: 30,
        ingredients: ["beans", "vegetables"],
        ingredientList: [
            "1 can kidney beans, drained",
            "1 can diced tomatoes (14 oz)",
            "1/2 onion, chopped",
            "1 bell pepper, chopped",
            "1 tbsp chili powder",
            "1 tsp cumin"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Chili_con_carne_50_A.jpg/960px-Chili_con_carne_50_A.jpg",
        photo: {
            author: "René Hourdry",
            license: "CC0",
            page: "https://commons.wikimedia.org/wiki/File:Chili_con_carne_50_A.jpg"
        },
        description: "A hearty one-pot chili that simmers on the stove with no fancy steps."
    },
    {
        id: 18,
        name: "Baked Mac & Cheese",
        category: "dinner",
        time: 30,
        ingredients: ["pasta", "cheese"],
        ingredientList: [
            "8 oz macaroni",
            "2 tbsp butter",
            "2 tbsp flour",
            "1 1/2 cups milk",
            "2 cups shredded cheddar",
            "1/4 cup breadcrumbs"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Macaroni_and_cheese_%282%29_%28cropped%29.jpg/960px-Macaroni_and_cheese_%282%29_%28cropped%29.jpg",
        photo: {
            author: "Sumeet Jain",
            license: "CC BY-SA 2.0",
            page: "https://commons.wikimedia.org/wiki/File:Macaroni_and_cheese_(2)_(cropped).jpg"
        },
        description: "Creamy homemade cheese sauce baked with a crispy breadcrumb topping."
    },
    {
        id: 19,
        name: "Yogurt Parfait",
        category: "snack",
        time: 5,
        ingredients: ["fruit"],
        ingredientList: [
            "1 cup yogurt",
            "1/2 cup granola",
            "1/2 cup mixed berries",
            "1 tbsp honey"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Dannon_Low_Fat_Yogurt_Parfait_2_%2815876174771%29.jpg/960px-Dannon_Low_Fat_Yogurt_Parfait_2_%2815876174771%29.jpg",
        photo: {
            author: "Willis Lam",
            license: "CC BY-SA 2.0",
            page: "https://commons.wikimedia.org/wiki/File:Dannon_Low_Fat_Yogurt_Parfait_2_(15876174771).jpg"
        },
        description: "Layers of yogurt, granola, and berries in a glass. No cooking required."
    },
    {
        id: 20,
        name: "Apple Slices with Peanut Butter",
        category: "snack",
        time: 5,
        ingredients: ["fruit"],
        ingredientList: [
            "1 apple",
            "2 tbsp peanut butter",
            "1 tsp cinnamon"
        ],
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Apple_slices%2C_2013_%2801%29.jpg/960px-Apple_slices%2C_2013_%2801%29.jpg",
        photo: {
            author: "Alan Levine",
            license: "CC BY 2.0",
            page: "https://commons.wikimedia.org/wiki/File:Apple_slices,_2013_(01).jpg"
        },
        description: "A crunchy, filling snack that takes about five minutes to put together."
    }
];

const CATEGORY_LABELS = {
    all: "All",
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    snack: "Snack"
};

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const DAY_LABELS = {
    monday: "Monday",
    tuesday: "Tuesday",
    wednesday: "Wednesday",
    thursday: "Thursday",
    friday: "Friday",
    saturday: "Saturday",
    sunday: "Sunday"
};
const MEAL_TYPES = ["breakfast", "lunch", "dinner", "snack"];
const LIST_CATEGORIES = ["produce", "dairy", "meat", "pantry", "frozen"];

const STORAGE_KEYS = {
    mealPlan: "yck-meal-plan",
    shoppingList: "yck-shopping-list"
};

function formatCategory(value) {
    return CATEGORY_LABELS[value] || value;
}

function formatDay(value) {
    return DAY_LABELS[value] || formatCategory(value);
}

function loadJSON(key, fallback) {
    try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveJSON(key, value) {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        // Storage may be unavailable (for example, in private browsing). The
        // feature still works for the current visit.
    }
}

function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) {
        element.className = className;
    }
    if (text !== undefined) {
        element.textContent = text;
    }
    return element;
}

function createRecipeCard(recipe) {
    const card = createElement("article", "recipe-card");

    const image = document.createElement("img");
    image.src = recipe.image;
    image.alt = recipe.name;
    image.loading = "lazy";
    card.append(image);

    card.append(createElement("h3", null, recipe.name));
    card.append(createElement("p", null, `Ready in ${recipe.time} minutes`));
    card.append(createElement("span", "recipe-category", formatCategory(recipe.category)));

    return card;
}

/* Recipe finder */
function initRecipeFinder() {
    const finder = document.querySelector(".recipe-finder");
    if (!finder) {
        return;
    }

    const steps = {
        1: document.getElementById("finder-step-1"),
        2: document.getElementById("finder-step-2"),
        3: document.getElementById("finder-step-3")
    };
    const resultsStep = document.getElementById("recipe-results");
    const resultsContainer = document.getElementById("matched-recipes");
    const resultsHeading = resultsStep.querySelector("h3");
    const state = { meal: null, time: null };

    function showStep(step) {
        finder.querySelectorAll(".finder-step").forEach((element) => {
            element.classList.toggle("active", element === step);
        });
    }

    steps[1].querySelectorAll(".options button").forEach((button) => {
        button.addEventListener("click", () => {
            state.meal = button.dataset.value;
            showStep(steps[2]);
        });
    });

    steps[2].querySelectorAll(".options button").forEach((button) => {
        button.addEventListener("click", () => {
            state.time = Number(button.dataset.value);
            showStep(steps[3]);
        });
    });

    finder.querySelectorAll("[data-back]").forEach((button) => {
        button.addEventListener("click", () => {
            showStep(steps[Number(button.dataset.back)]);
        });
    });

    document.getElementById("find-recipe-btn").addEventListener("click", () => {
        if (!state.meal || !state.time) {
            return;
        }

        const selectedIngredients = Array.from(
            finder.querySelectorAll('input[name="ingredients"]:checked')
        ).map((input) => input.value);

        const matches = recipes
            .filter((recipe) => recipe.category === state.meal)
            .filter((recipe) => {
                return recipe.time <= state.time;
            })
            .map((recipe) => ({
                recipe,
                score: selectedIngredients.filter((ingredient) =>
                    recipe.ingredients.includes(ingredient)
                ).length
            }))
            .filter((match) => selectedIngredients.length === 0 || match.score > 0)
            .sort((a, b) => b.score - a.score || a.recipe.time - b.recipe.time);

        resultsContainer.textContent = "";
        resultsHeading.textContent = matches.length
            ? `We found ${matches.length} recipe${matches.length === 1 ? "" : "s"} for you!`
            : "We couldn't find a match";

        if (matches.length === 0) {
            resultsContainer.append(
                createElement(
                    "p",
                    "empty-state",
                    "Try adding more ingredients or choosing a longer cooking time, then search again."
                )
            );
        } else {
            matches.forEach((match) => {
                resultsContainer.append(createRecipeCard(match.recipe));
            });
        }

        showStep(resultsStep);
    });

    document.getElementById("start-over-btn").addEventListener("click", () => {
        state.meal = null;
        state.time = null;
        finder.querySelectorAll('input[name="ingredients"]').forEach((input) => {
            input.checked = false;
        });
        resultsContainer.textContent = "";
        showStep(steps[1]);
    });
}

/* Recipe grid and category filters on the home page */
function initRecipeGrid() {
    const grid = document.querySelector(".recipes-grid");
    if (!grid) {
        return;
    }

    recipes.forEach((recipe) => {
        const item = document.createElement("article");
        item.className = "recipe-item";
        item.dataset.category = recipe.category;

        const image = document.createElement("img");
        image.src = recipe.image;
        image.alt = recipe.name;
        image.loading = "lazy";
        item.append(image);

        const info = createElement("div", "recipe-info");
        info.append(createElement("h3", null, recipe.name));

        const meta = createElement("div", "recipe-meta");
        meta.append(createElement("span", null, `⏱️ ${recipe.time} mins`));
        meta.append(createElement("span", null, "Easy"));
        info.append(meta);

        info.append(createElement("p", null, recipe.description));
        info.append(createElement("span", "recipe-category", formatCategory(recipe.category)));
        item.append(info);

        grid.append(item);
    });

    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((other) => {
                other.classList.toggle("active", other === button);
            });

            const filter = button.dataset.filter;
            grid.querySelectorAll(".recipe-item").forEach((item) => {
                item.hidden = filter !== "all" && item.dataset.category !== filter;
            });
        });
    });
}

/* Full recipe list page */
function initRecipesPage() {
    const list = document.getElementById("recipe-list");
    if (!list) {
        return;
    }

    recipes.forEach((recipe) => {
        const article = document.createElement("article");
        article.className = "recipe";
        article.id = `recipe-${recipe.id}`;

        const layout = createElement("div", "recipeFix");

        const imageContainer = createElement("div", "recipeImgC");
        const image = document.createElement("img");
        image.src = recipe.image;
        image.alt = recipe.name;
        image.loading = "lazy";
        imageContainer.append(image);
        layout.append(imageContainer);

        const info = createElement("div", "recipeInfo");
        info.append(createElement("span", "recipeName", recipe.name));
        info.append(createElement("span", "recipeCategory", formatCategory(recipe.category)));
        info.append(createElement("span", "recipeTime", `Ready in ${recipe.time} minutes`));

        const ingredients = createElement("ul", "recipeIngredients");
        recipe.ingredientList.forEach((ingredient) => {
            ingredients.append(createElement("li", "ingredient", ingredient));
        });
        info.append(ingredients);

        info.append(createElement("p", "recipeDescription", recipe.description));
        layout.append(info);
        article.append(layout);
        list.append(article);
    });
}

/* Weekly meal planner */
function initMealPlanner() {
    const grid = document.querySelector(".week-grid");
    const panel = document.getElementById("meal-options");
    if (!grid || !panel) {
        return;
    }

    const title = document.getElementById("meal-options-title");
    const select = document.getElementById("meal-type");
    const saveButton = document.getElementById("save-meal");
    const cancelButton = document.getElementById("cancel-meal");

    let plan = loadJSON(STORAGE_KEYS.mealPlan, {});
    if (!plan || typeof plan !== "object" || Array.isArray(plan)) {
        plan = {};
    }

    // Remove any invalid entries left over from older versions of the page.
    Object.keys(plan).forEach((day) => {
        if (!DAYS.includes(day) || !Array.isArray(plan[day])) {
            delete plan[day];
            return;
        }
        plan[day] = plan[day].filter((meal) => MEAL_TYPES.includes(meal));
    });

    let activeDay = null;
    let activeDayButton = null;

    function persist() {
        saveJSON(STORAGE_KEYS.mealPlan, plan);
    }

    function render() {
        DAYS.forEach((day) => {
            const cell = grid.querySelector(`.day[data-day="${day}"]`);
            if (!cell) {
                return;
            }

            cell.querySelectorAll(".meal-entry").forEach((entry) => entry.remove());
            const addButton = cell.querySelector(".add-meal");

            (plan[day] || []).forEach((meal, index) => {
                const entry = createElement("div", "meal-entry");
                const label = createElement("span", null, formatCategory(meal));

                const removeButton = createElement("button", "remove-meal", "×");
                removeButton.type = "button";
                removeButton.dataset.index = index;
                removeButton.setAttribute(
                    "aria-label",
                    `Remove ${formatCategory(meal)} from ${formatDay(day)}`
                );

                entry.append(label, removeButton);
                cell.insertBefore(entry, addButton);
            });
        });
    }

    function closePanel() {
        panel.classList.add("hidden");
        if (activeDayButton) {
            activeDayButton.focus();
        }
        activeDay = null;
        activeDayButton = null;
    }

    grid.addEventListener("click", (event) => {
        const addButton = event.target.closest(".add-meal");
        if (addButton) {
            const cell = addButton.closest(".day");
            activeDay = cell.dataset.day;
            activeDayButton = addButton;
            title.textContent = `Add a meal for ${formatDay(activeDay)}`;
            panel.classList.remove("hidden");
            select.value = "breakfast";
            select.focus();
            return;
        }

        const removeButton = event.target.closest(".remove-meal");
        if (removeButton) {
            const cell = removeButton.closest(".day");
            const day = cell.dataset.day;
            const index = Number(removeButton.dataset.index);

            if (Array.isArray(plan[day])) {
                plan[day].splice(index, 1);
                if (plan[day].length === 0) {
                    delete plan[day];
                }
            }

            persist();
            render();
        }
    });

    saveButton.addEventListener("click", () => {
        if (!activeDay) {
            return;
        }

        if (!Array.isArray(plan[activeDay])) {
            plan[activeDay] = [];
        }
        plan[activeDay].push(select.value);

        persist();
        render();
        closePanel();
    });

    cancelButton.addEventListener("click", closePanel);

    render();
}

/* Shopping list generator */
function initShoppingList() {
    const listDisplay = document.querySelector(".list-display");
    const input = document.getElementById("new-item");
    const categorySelect = document.getElementById("item-category");
    const addButton = document.getElementById("add-item");
    const printButton = document.getElementById("print-list");
    const status = document.getElementById("list-status");
    if (!listDisplay || !input || !categorySelect || !addButton) {
        return;
    }

    let items = loadJSON(STORAGE_KEYS.shoppingList, []);
    if (!Array.isArray(items)) {
        items = [];
    }
    items = items.filter(
        (item) =>
            item &&
            typeof item.name === "string" &&
            item.name.trim() &&
            LIST_CATEGORIES.includes(item.category)
    );

    let statusTimer = null;

    function showStatus(message) {
        if (!status) {
            return;
        }
        status.textContent = message;
        window.clearTimeout(statusTimer);
        statusTimer = window.setTimeout(() => {
            status.textContent = "";
        }, 3000);
    }

    function persist() {
        saveJSON(STORAGE_KEYS.shoppingList, items);
    }

    function render() {
        LIST_CATEGORIES.forEach((category) => {
            const list = listDisplay.querySelector(
                `.category[data-category="${category}"] ul`
            );
            if (!list) {
                return;
            }

            list.textContent = "";
            const categoryItems = items.filter((item) => item.category === category);

            if (categoryItems.length === 0) {
                list.append(createElement("li", "empty", "Nothing yet"));
                return;
            }

            categoryItems.forEach((item) => {
                const listItem = document.createElement("li");
                listItem.append(createElement("span", null, item.name));

                const removeButton = createElement("button", "remove-item", "×");
                removeButton.type = "button";
                removeButton.dataset.id = item.id;
                removeButton.setAttribute("aria-label", `Remove ${item.name}`);
                listItem.append(removeButton);

                list.append(listItem);
            });
        });
    }

    function addItem() {
        const name = input.value.trim();
        if (!name) {
            input.focus();
            return;
        }

        const category = categorySelect.value;
        const duplicate = items.some(
            (item) =>
                item.category === category &&
                item.name.toLowerCase() === name.toLowerCase()
        );

        if (duplicate) {
            showStatus(`"${name}" is already on your ${formatCategory(category).toLowerCase()} list.`);
            return;
        }

        items.push({
            id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
            name,
            category
        });

        persist();
        render();
        input.value = "";
        input.focus();
        showStatus(`Added ${name}.`);
    }

    addButton.addEventListener("click", addItem);

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            addItem();
        }
    });

    listDisplay.addEventListener("click", (event) => {
        const removeButton = event.target.closest(".remove-item");
        if (!removeButton) {
            return;
        }

        items = items.filter((item) => item.id !== removeButton.dataset.id);
        persist();
        render();
    });

    if (printButton) {
        printButton.addEventListener("click", () => window.print());
    }

    render();
}

/* Video category filters */
function initVideoFilters() {
    const grid = document.getElementById("video-grid");
    const buttons = document.querySelectorAll(".category-btn");
    const emptyMessage = document.getElementById("video-empty");
    if (!grid || buttons.length === 0) {
        return;
    }

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            buttons.forEach((other) => {
                other.classList.toggle("active", other === button);
            });

            const filter = button.dataset.filter;
            let visibleCount = 0;

            grid.querySelectorAll(".video-card").forEach((card) => {
                const visible = filter === "all" || card.dataset.category === filter;
                card.hidden = !visible;
                if (visible) {
                    visibleCount += 1;
                }
            });

            if (emptyMessage) {
                emptyMessage.hidden = visibleCount > 0;
            }
        });
    });
}

/* Source list generated from the recipe photos */
function initSourcesList() {
    const list = document.getElementById("sources-list");
    if (!list) {
        return;
    }

    recipes.forEach((recipe) => {
        const listItem = document.createElement("li");
        const link = document.createElement("a");
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        if (recipe.photo) {
            link.href = recipe.photo.page;
            link.textContent = `${recipe.name} photo by ${recipe.photo.author} (${recipe.photo.license})`;
            listItem.append(link, document.createTextNode(" via Wikimedia Commons"));
        } else {
            link.href = recipe.image;
            link.textContent = `${recipe.name} photo`;
            listItem.append(link, document.createTextNode(" on Unsplash"));
        }

        list.append(listItem);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initRecipeFinder();
    initRecipeGrid();
    initRecipesPage();
    initMealPlanner();
    initShoppingList();
    initVideoFilters();
    initSourcesList();
});
