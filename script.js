
// ==============================
// LANGUAGE TRANSLATIONS
// ==============================

const translations = {
    en: {
        home: "Home",
        recipes: "Recipes",
        about: "About",
        subtitle: "GOOD FOOD, GOOD MOOD.",
        heroTitle: "Make every meal",
        special: "special.",
        heroDescription: "Discover delicious recipes and make something wonderful every day.",
        explore: "Explore recipes →",
        discover: "DISCOVER",
        popular: "Popular recipes.",
        recipeDescription: "Find your next favorite meal.",
        search: "Search recipes...",
        all: "All",
        breakfast: "Breakfast",
        lunch: "Lunch",
        dinner: "Dinner",
        dessert: "Dessert",
        salad: "Salad",
        favorites: "Favorites",
        aboutUs: "ABOUT US",
        aboutTitle: "Food brings us together.",
        aboutDescription: "Cuisine is a place to discover simple, delicious recipes and enjoy the art of cooking.",
        footer: "© 2026 Cuisine. All rights reserved.",
        ingredients: "Ingredients",
        instructions: "Instructions",
        minutes: "min",
        results: "recipes found",
        noResults: "No recipes found. Try another search.",
        noFavorites: "No matching favorite recipes yet.",
        addFavorite: "Add to favorites",
        removeFavorite: "Remove from favorites"
    },

    mn: {
        home: "Нүүр",
        recipes: "Жорууд",
        about: "Бидний тухай",
        subtitle: "АМТТАЙ ХООЛ, САЙХАН СЭТГЭЛ.",
        heroTitle: "Хоол бүрийг",
        special: "онцгой болго.",
        heroDescription: "Амттай хоолны жоруудыг нээж, өдөр бүр гайхалтай хоол бүтээгээрэй.",
        explore: "Жорууд үзэх →",
        discover: "ШИНЭЭР НЭЭ",
        popular: "Алдартай жорууд.",
        recipeDescription: "Өөрийн дуртай хоолыг олоорой.",
        search: "Хоолны жор хайх...",
        all: "Бүгд",
        breakfast: "Өглөөний хоол",
        lunch: "Өдрийн хоол",
        dinner: "Оройн хоол",
        dessert: "Амттан",
        salad: "Салат",
        favorites: "Дуртай жорууд",
        aboutUs: "БИДНИЙ ТУХАЙ",
        aboutTitle: "Хоол биднийг нэгтгэдэг.",
        aboutDescription: "Cuisine бол энгийн, амттай хоолны жоруудыг нээж, хоол хийх урлагийг мэдрэх орон зай юм.",
        footer: "© 2026 Cuisine. Бүх эрх хуулиар хамгаалагдсан.",
        ingredients: "Орц",
        instructions: "Хийх заавар",
        minutes: "мин",
        results: "жор олдлоо",
        noResults: "Жор олдсонгүй. Өөр үгээр хайна уу.",
        noFavorites: "Тохирох дуртай жор байхгүй байна.",
        addFavorite: "Дуртай жордоо нэмэх",
        removeFavorite: "Дуртай жороос хасах"
    }
};


// ==============================
// RECIPE DATABASE
// ==============================

const recipes = [
    {
        id: 1,
        category: "dinner",
        time: 25,
        image: "images/creamy_pasta.jpg",

        en: {
            name: "Creamy Pasta",
            ingredients: [
                "200g pasta",
                "150ml cream",
                "2 cloves garlic",
                "50g parmesan cheese",
                "Salt and pepper"
            ],
            instructions: [
                "Boil the pasta until cooked.",
                "Fry the garlic in a pan.",
                "Add cream and parmesan cheese.",
                "Mix the pasta with the sauce.",
                "Season and serve."
            ]
        },

        mn: {
            name: "Цөцгийтэй паста",
            ingredients: [
                "200гр гоймон",
                "150мл цөцгий",
                "2 хумс сармис",
                "50гр пармезан бяслаг",
                "Давс, хар перец"
            ],
            instructions: [
                "Гоймонгоо чанаж болгоно.",
                "Сармисаа хайруулын тавганд хуурна.",
                "Цөцгий болон бяслагаа нэмнэ.",
                "Гоймонгоо соустай холино.",
                "Амтлаад таваглана."
            ]
        }
    },

    {
        id: 2,
        category: "breakfast",
        time: 10,
        image: "images/avocado_toast.jpg",

        en: {
            name: "Avocado Toast",
            ingredients: [
                "2 slices of bread",
                "1 avocado",
                "1 egg",
                "Lemon juice",
                "Salt and pepper"
            ],
            instructions: [
                "Toast the bread.",
                "Mash the avocado.",
                "Add lemon juice and salt.",
                "Spread avocado on the toast.",
                "Cook the egg and place it on top."
            ]
        },

        mn: {
            name: "Авокадотой шарсан талх",
            ingredients: [
                "2 зүсэм талх",
                "1 авокадо",
                "1 өндөг",
                "Нимбэгний шүүс",
                "Давс, хар перец"
            ],
            instructions: [
                "Талхаа шарна.",
                "Авокадогоо нухна.",
                "Нимбэгний шүүс, давс нэмнэ.",
                "Авокадогоо талхан дээр түрхэнэ.",
                "Өндгөө болгож дээр нь тавина."
            ]
        }
    },

    {
        id: 3,
        category: "lunch",
        time: 30,
        image: "images/grilled_chicken.jpg",

        en: {
            name: "Grilled Chicken",
            ingredients: [
                "250g chicken breast",
                "2 tbsp olive oil",
                "2 cloves garlic",
                "Lemon juice",
                "Salt and pepper"
            ],
            instructions: [
                "Season the chicken with oil and spices.",
                "Heat a grill or frying pan.",
                "Cook the chicken on both sides.",
                "Cook until the center reaches 74°C.",
                "Serve with vegetables."
            ]
        },

        mn: {
            name: "Шарсан тахианы мах",
            ingredients: [
                "250гр тахианы цээж мах",
                "2 хоолны халбага оливын тос",
                "2 хумс сармис",
                "Нимбэгний шүүс",
                "Давс, хар перец"
            ],
            instructions: [
                "Тахианы махаа тос, амтлагчаар амтална.",
                "Хайруулын тавгаа халаана.",
                "Махаа хоёр талаар нь шарна.",
                "Махны доторх хэм 74°C хүртэл болгоно.",
                "Ногоотой хамт таваглана."
            ]
        }
    },

    {
        id: 4,
        category: "salad",
        time: 15,
        image: "images/fresh_salad.jpg",

        en: {
            name: "Fresh Salad",
            ingredients: [
                "Lettuce",
                "1 cucumber",
                "2 tomatoes",
                "Olive oil",
                "Lemon juice"
            ],
            instructions: [
                "Wash all the vegetables.",
                "Cut the cucumber and tomatoes.",
                "Mix everything in a bowl.",
                "Add olive oil and lemon juice.",
                "Serve fresh."
            ]
        },

        mn: {
            name: "Шинэ ногооны салат",
            ingredients: [
                "Салатны навч",
                "1 өргөст хэмх",
                "2 улаан лооль",
                "Оливын тос",
                "Нимбэгний шүүс"
            ],
            instructions: [
                "Бүх ногоогоо угаана.",
                "Өргөст хэмх, улаан лоолио хэрчинэ.",
                "Бүгдийг саванд хийж холино.",
                "Оливын тос, нимбэгний шүүс нэмнэ.",
                "Шинээр нь таваглана."
            ]
        }
    },

    {
        id: 5,
        category: "dessert",
        time: 50,
        image: "images/chocolate_cake.jpg",

        en: {
            name: "Chocolate Cake",
            ingredients: [
                "200g flour",
                "150g sugar",
                "50g cocoa powder",
                "2 eggs",
                "200ml milk",
                "100g melted butter",
                "2 tsp baking powder"
            ],
            instructions: [
                "Preheat the oven to 180°C.",
                "Mix the dry ingredients.",
                "Add eggs, milk and melted butter.",
                "Pour into a greased cake pan.",
                "Bake for 30–35 minutes and let cool."
            ]
        },

        mn: {
            name: "Шоколадтай бялуу",
            ingredients: [
                "200гр гурил",
                "150гр элсэн чихэр",
                "50гр какао нунтаг",
                "2 өндөг",
                "200мл сүү",
                "100гр хайлуулсан цөцгийн тос",
                "2 цайны халбага хөөлгөгч"
            ],
            instructions: [
                "Шарах шүүгээг 180°C хүртэл халаана.",
                "Хуурай орцуудаа холино.",
                "Өндөг, сүү, хайлуулсан тосоо нэмнэ.",
                "Тосолсон хэвэнд зуурмагаа хийнэ.",
                "30–35 минут жигнээд хөргөнө."
            ]
        }
    },

    {
        id: 6,
        category: "breakfast",
        time: 20,
        image: "images/pancakes.jpg",

        en: {
            name: "Pancakes",
            ingredients: [
                "150g flour",
                "1 egg",
                "200ml milk",
                "2 tbsp sugar",
                "1 tsp baking powder",
                "Butter"
            ],
            instructions: [
                "Mix flour, sugar and baking powder.",
                "Add milk and egg.",
                "Mix until smooth.",
                "Cook small portions in a buttered pan.",
                "Serve with honey or fruit."
            ]
        },

        mn: {
            name: "Панкейк",
            ingredients: [
                "150гр гурил",
                "1 өндөг",
                "200мл сүү",
                "2 хоолны халбага элсэн чихэр",
                "1 цайны халбага хөөлгөгч",
                "Цөцгийн тос"
            ],
            instructions: [
                "Гурил, элсэн чихэр, хөөлгөгчөө холино.",
                "Сүү болон өндгөө нэмнэ.",
                "Жигд болтол хутгана.",
                "Тосолсон тавганд бага багаар шарна.",
                "Зөгийн бал эсвэл жимстэй таваглана."
            ]
        }
    }
];


// ==============================
// LOCAL STORAGE
// ==============================

function loadStorage(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        console.warn("Local storage is unavailable.");
    }
}


// ==============================
// WEBSITE STATE
// ==============================

let currentLanguage = loadStorage("cuisineLanguage", "en");

if (!translations[currentLanguage]) {
    currentLanguage = "en";
}

let favorites = loadStorage("cuisineFavorites", []);

if (!Array.isArray(favorites)) {
    favorites = [];
}

let currentCategory = "all";
let searchQuery = "";
let favoritesOnly = false;
let openedRecipe = null;
let lastFocusedElement = null;


// ==============================
// HTML ELEMENTS
// ==============================

const grid = document.getElementById("recipeGrid");
const searchInput = document.getElementById("searchInput");
const languageSelect = document.getElementById("languageSelect");
const favoriteToggle = document.getElementById("favoriteToggle");
const showFavorites = document.getElementById("showFavorites");
const favoriteCount = document.getElementById("favoriteCount");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");

const modal = document.getElementById("recipeModal");
const closeModalButton = document.getElementById("closeModal");
const modalFavorite = document.getElementById("modalFavorite");


// ==============================
// LANGUAGE SWITCH
// ==============================

function changeLanguage(language) {
    currentLanguage = language;

    saveStorage("cuisineLanguage", language);

    document.documentElement.lang = language;
    languageSelect.value = language;

    const text = translations[language];

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (text[key]) {
            element.textContent = text[key];
        }
    });

    searchInput.placeholder = text.search;
    searchInput.setAttribute("aria-label", text.search);

    document.title = language === "mn"
        ? "Cuisine — Амттай хоолны жорууд"
        : "Cuisine — Discover Good Food";

    displayRecipes();

    if (openedRecipe !== null) {
        updateModal(openedRecipe);
    }
}

languageSelect.addEventListener("change", event => {
    changeLanguage(event.target.value);
});


// ==============================
// DISPLAY RECIPES
// ==============================

function displayRecipes() {
    const text = translations[currentLanguage];

    grid.innerHTML = "";

    const filteredRecipes = recipes.filter(recipe => {

        const searchableText = [
            recipe.en.name,
            recipe.mn.name,
            translations.en[recipe.category],
            translations.mn[recipe.category],
            ...recipe.en.ingredients,
            ...recipe.mn.ingredients
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchQuery);

        const matchesCategory =
            currentCategory === "all" ||
            recipe.category === currentCategory;

        const matchesFavorites =
            !favoritesOnly ||
            favorites.includes(recipe.id);

        return matchesSearch &&
               matchesCategory &&
               matchesFavorites;
    });

    filteredRecipes.forEach(recipe => {

        const info = recipe[currentLanguage];
        const isSaved = favorites.includes(recipe.id);

        const card = document.createElement("article");

        card.className = "recipe-card";
        card.tabIndex = 0;
        card.dataset.id = recipe.id;

        card.innerHTML = `
            <div class="card-image">
                <img src="${recipe.image}"
                     alt="${info.name}"
                     loading="lazy">
            </div>

            <button class="heart-button ${isSaved ? "saved" : ""}"
                    aria-label="${isSaved ? text.removeFavorite : text.addFavorite}"
                    aria-pressed="${isSaved}">
                ${isSaved ? "♥" : "♡"}
            </button>

            <div class="card-content">
                <p class="card-category">
                    ${text[recipe.category]}
                </p>

                <h3>${info.name}</h3>

                <p class="card-time">
                    ◷ ${recipe.time} ${text.minutes}
                </p>
            </div>
        `;

        card.addEventListener("click", () => {
            openRecipe(recipe.id);
        });

        card.addEventListener("keydown", event => {
            if (event.target === card &&
                (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                openRecipe(recipe.id);
            }
        });

        card.querySelector(".heart-button")
            .addEventListener("click", event => {
                event.stopPropagation();
                toggleFavorite(recipe.id);
            });

        grid.appendChild(card);
    });

    resultCount.textContent =
        `${filteredRecipes.length} ${text.results}`;

    emptyMessage.hidden = filteredRecipes.length !== 0;

    emptyMessage.textContent = favoritesOnly
        ? text.noFavorites
        : text.noResults;

    favoriteCount.textContent = favorites.length;

    favoriteToggle.classList.toggle("active", favoritesOnly);
    showFavorites.classList.toggle("active", favoritesOnly);

    favoriteToggle.setAttribute("aria-pressed", favoritesOnly);
    showFavorites.setAttribute("aria-pressed", favoritesOnly);
    favoriteToggle.setAttribute("aria-label", text.favorites);
}


// ==============================
// SEARCH FUNCTION
// ==============================

searchInput.addEventListener("input", event => {
    searchQuery = event.target.value.toLowerCase().trim();
    displayRecipes();
});


// ==============================
// CATEGORY FILTER
// ==============================

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        currentCategory = button.dataset.category;

        document.querySelectorAll(".filter").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayRecipes();
    });
});


// ==============================
// FAVORITES FUNCTION
// ==============================

function toggleFavorite(id) {

    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    saveStorage("cuisineFavorites", favorites);

    displayRecipes();

    if (openedRecipe !== null) {
        updateModal(openedRecipe);
    }
}

function toggleFavoritesView() {

    favoritesOnly = !favoritesOnly;

    if (favoritesOnly) {
        currentCategory = "all";
        searchQuery = "";
        searchInput.value = "";

        document.querySelectorAll(".filter").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === "all"
            );
        });
    }

    displayRecipes();

    document.getElementById("recipes").scrollIntoView({
        behavior: "smooth"
    });
}

favoriteToggle.addEventListener("click", toggleFavoritesView);

showFavorites.addEventListener("click", toggleFavoritesView);


// ==============================
// RECIPE MODAL
// ==============================

function openRecipe(id) {

    lastFocusedElement = document.activeElement;
    openedRecipe = id;

    updateModal(id);

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    closeModalButton.focus();
}

function updateModal(id) {

    const recipe = recipes.find(item => item.id === id);

    if (!recipe) return;

    const info = recipe[currentLanguage];
    const text = translations[currentLanguage];

    document.getElementById("modalImage").src = recipe.image;
    document.getElementById("modalImage").alt = info.name;

    document.getElementById("modalTitle").textContent =
        info.name;

    document.getElementById("modalCategory").textContent =
        text[recipe.category];

    document.getElementById("modalTime").textContent =
        `◷ ${recipe.time} ${text.minutes}`;

    document.getElementById("modalIngredients").innerHTML =
        info.ingredients.map(item => `<li>${item}</li>`).join("");

    document.getElementById("modalInstructions").innerHTML =
        info.instructions.map(item => `<li>${item}</li>`).join("");

    const isSaved = favorites.includes(id);

    modalFavorite.classList.toggle("saved", isSaved);

    modalFavorite.textContent = isSaved
        ? `♥ ${text.removeFavorite}`
        : `♡ ${text.addFavorite}`;

    modalFavorite.setAttribute("aria-pressed", isSaved);
}

modalFavorite.addEventListener("click", () => {
    if (openedRecipe !== null) {
        toggleFavorite(openedRecipe);
    }
});

function closeRecipe() {

    modal.hidden = true;
    document.body.style.overflow = "";

    const previousId = openedRecipe;
    openedRecipe = null;

    if (lastFocusedElement && lastFocusedElement.isConnected) {
        lastFocusedElement.focus();
    } else {
        const card = grid.querySelector(`[data-id="${previousId}"]`);
        if (card) card.focus();
    }
}

closeModalButton.addEventListener("click", closeRecipe);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeRecipe();
    }
});

document.addEventListener("keydown", event => {

    if (modal.hidden) return;

    if (event.key === "Escape") {
        closeRecipe();
    }

    if (event.key === "Tab") {
        const buttons = [closeModalButton, modalFavorite];

        if (event.shiftKey &&
            document.activeElement === buttons[0]) {
            event.preventDefault();
            buttons[1].focus();
        } else if (!event.shiftKey &&
                   document.activeElement === buttons[1]) {
            event.preventDefault();
            buttons[0].focus();
        }
    }
});


// ==============================
// START WEBSITE
// ==============================

changeLanguage(currentLanguage);

// Dark Mode

const themeToggle = document.getElementById("themeToggle");

function updateThemeIcon() {
    themeToggle.textContent =
        document.body.classList.contains("dark-mode")
        ? "☀" : "☾";
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();
});
