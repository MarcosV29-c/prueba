// Simulación de datos para las recetas. En una aplicación real, esto vendría de un backend.
const RECIPES_DATA = {
    'Republica Dominicana': [
        { id: 1, name: 'Sancocho', description: 'Un guiso espeso y sustancioso de siete carnes diferentes.', difficulty: 'Difícil', prepTime: '120 min', image: 'https://cdn.pixabay.com/photo/2016/06/15/00/40/sancocho-1457813_960_720.jpg', ingredients: ['Carne de res', 'Pollo', 'Yuca', 'Plátano verde', 'Auyama', 'Cilantro'], steps: ['Paso 1: Cocinar las carnes.', 'Paso 2: Agregar los vegetales.', 'Paso 3: Dejar espesar.'] },
        { id: 2, name: 'Mangú', description: 'Puré de plátano verde servido con cebolla salteada y "los tres golpes".', difficulty: 'Fácil', prepTime: '30 min', image: 'https://cdn.pixabay.com/photo/2017/08/17/14/05/mangu-2651474_960_720.jpg', ingredients: ['Plátanos verdes', 'Mantequilla', 'Cebolla roja', 'Aceite'], steps: ['Paso 1: Hervir los plátanos.', 'Paso 2: Majar con mantequilla.', 'Paso 3: Servir con cebolla.'] },
    ],
    'Italia': [
        { id: 3, name: 'Lasaña', description: 'Un plato al horno con capas de pasta, ragú y salsa bechamel.', difficulty: 'Media', prepTime: '90 min', image: 'https://cdn.pixabay.com/photo/2017/02/05/21/20/lasagna-2041935_960_720.jpg', ingredients: ['Pasta para lasaña', 'Carne molida', 'Tomate', 'Mozzarella', 'Bechamel'], steps: ['Paso 1: Preparar el ragú.', 'Paso 2: Armar las capas.', 'Paso 3: Hornear hasta dorar.'] },
    ],
    'Venezuela': [
        { id: 4, name: 'Arepa', description: 'El pan de cada día, hecho de masa de maíz molido o harina precocida.', difficulty: 'Fácil', prepTime: '20 min', image: 'https://cdn.pixabay.com/photo/2018/06/05/18/19/arepas-3456385_960_720.jpg', ingredients: ['Harina de maíz', 'Agua', 'Sal', 'Relleno de tu elección'], steps: ['Paso 1: Mezclar los ingredientes.', 'Paso 2: Dar forma a las arepas.', 'Paso 3: Cocinar en budare.'] },
    ],
    'India': [
        { id: 5, name: 'Pollo Tikka Masala', description: 'Trozos de pollo marinados y asados en un horno tandoor, servidos en una salsa cremosa.', difficulty: 'Media', prepTime: '60 min', image: 'https://cdn.pixabay.com/photo/2016/11/20/09/06/chicken-tikka-masala-1842065_960_720.jpg', ingredients: ['Pollo', 'Yogur', 'Especias', 'Tomates', 'Crema'], steps: ['Paso 1: Marinar el pollo.', 'Paso 2: Cocinar la salsa.', 'Paso 3: Combinar y servir.'] },
    ],
    'China': [
        { id: 6, name: 'Chow Mein', description: 'Un plato de fideos salteados con vegetales y carne o tofu.', difficulty: 'Fácil', prepTime: '25 min', image: 'https://cdn.pixabay.com/photo/2017/01/18/16/09/chinese-food-1990422_960_720.jpg', ingredients: ['Fideos', 'Zanahoria', 'Repollo', 'Cebolla', 'Proteína'], steps: ['Paso 1: Cocinar los fideos.', 'Paso 2: Saltear los vegetales.', 'Paso 3: Mezclar todo.'] },
    ],
    'Australia': [
        { id: 7, name: 'Pan con Vegemite', description: 'Pan tostado untado con mantequilla y la icónica pasta salada Vegemite.', difficulty: 'Muy Fácil', prepTime: '5 min', image: 'https://cdn.pixabay.com/photo/2017/03/10/19/21/bread-2134591_960_720.jpg', ingredients: ['Pan', 'Mantequilla', 'Vegemite'], steps: ['Paso 1: Tostar el pan.', 'Paso 2: Untar mantequilla.', 'Paso 3: Aplicar Vegemite (con moderación!).'] },
    ],
};

// Recetas populares para la página de inicio
const POPULAR_RECIPES = [
    RECIPES_DATA['Republica Dominicana'][0], // Sancocho
    RECIPES_DATA['Italia'][0], // Lasaña
    RECIPES_DATA['Venezuela'][0], // Arepa
];

// ----------------------------------------------------
// --- Lógica de la interfaz de usuario ---
// ----------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    const popularContainer = document.getElementById('popular-recipes-container');
    const allRecipesContainer = document.getElementById('all-recipes-container');
    const countryMenu = document.getElementById('country-menu');
    const sections = document.querySelectorAll('main section');
    const navLinks = document.querySelectorAll('header nav a');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // Función para mostrar una sección y ocultar las demás
    const showSection = (sectionId) => {
        sections.forEach(section => {
            section.classList.add('hidden');
        });
        document.getElementById(sectionId).classList.remove('hidden');
    };

    // Manejar la navegación por los botones del menú superior
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('href').substring(1);
            showSection(sectionId);
            // Ocultar el menú móvil si está visible
            mobileMenu.classList.add('hidden');
        });
    });

    // Cargar las recetas populares al inicio
    const loadPopularRecipes = () => {
        popularContainer.innerHTML = ''; // Limpiar el contenedor
        POPULAR_RECIPES.forEach(recipe => {
            popularContainer.innerHTML += createRecipeCard(recipe);
        });
    };
    
    // Cargar todas las recetas
    const loadAllRecipes = () => {
        allRecipesContainer.innerHTML = '';
        Object.values(RECIPES_DATA).flat().forEach(recipe => {
            allRecipesContainer.innerHTML += createRecipeCard(recipe);
        });
    };

    // Crear la estructura de la barra lateral con subcategorías
    const createCountryMenu = () => {
        countryMenu.innerHTML = '';
        for (const country in RECIPES_DATA) {
            const countryItem = document.createElement('li');
            countryItem.innerHTML = `<button class="w-full text-left font-semibold text-stone-700 hover:text-orange-600 focus:outline-none country-button">${country}</button>`;
            
            const subMenu = document.createElement('ul');
            subMenu.classList.add('pl-4', 'mt-2', 'space-y-1', 'hidden');
            
            RECIPES_DATA[country].forEach(recipe => {
                const subItem = document.createElement('li');
                subItem.innerHTML = `<a href="#" class="block text-stone-600 hover:text-orange-600 text-sm recipe-link" data-recipe-id="${recipe.id}">${recipe.name}</a>`;
                subMenu.appendChild(subItem);
            });
            
            countryItem.appendChild(subMenu);
            countryMenu.appendChild(countryItem);
        }
    };
    
    // Lógica para el despliegue del menú lateral de países
    countryMenu.addEventListener('click', (e) => {
        const button = e.target.closest('.country-button');
        if (button) {
            const subMenu = button.nextElementSibling;
            if (subMenu) {
                subMenu.classList.toggle('hidden');
            }
        }
        const recipeLink = e.target.closest('.recipe-link');
        if (recipeLink) {
            e.preventDefault();
            const recipeId = parseInt(recipeLink.dataset.recipeId);
            const recipe = findRecipeById(recipeId);
            if (recipe) {
                showRecipePage(recipe);
            }
        }
    });

    // Búsqueda de recetas por ID
    const findRecipeById = (id) => {
        for (const country in RECIPES_DATA) {
            const recipe = RECIPES_DATA[country].find(r => r.id === id);
            if (recipe) {
                return recipe;
            }
        }
        return null;
    };

    // Función para crear la tarjeta de una receta
    const createRecipeCard = (recipe) => {
        return `
        <div class="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
            <img src="${recipe.image}" alt="${recipe.name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="text-xl font-bold text-orange-600">${recipe.name}</h3>
                <p class="text-stone-600 mt-2 text-sm line-clamp-2">${recipe.description}</p>
                <button class="mt-4 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors" onclick="showRecipePageFromCard(${recipe.id})">Ver Receta</button>
            </div>
        </div>
        `;
    };

    // Función para mostrar la página de receta individual
    const showRecipePage = (recipe) => {
        const recipePage = document.getElementById('recipe-page');
        const recipeDetails = document.getElementById('recipe-details');

        // Lógica para el breadcrumb
        const breadcrumbCountry = document.getElementById('breadcrumb-country');
        const breadcrumbRecipe = document.getElementById('breadcrumb-recipe');
        const countryName = Object.keys(RECIPES_DATA).find(key => RECIPES_DATA[key].some(r => r.id === recipe.id));
        
        breadcrumbCountry.textContent = countryName;
        breadcrumbRecipe.textContent = recipe.name;
        
        // Renderizar los detalles de la receta
        recipeDetails.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}" class="w-full h-96 object-cover rounded-lg mb-6">
            <h2 class="text-4xl font-bold text-orange-600 mb-4">${recipe.name}</h2>
            <p class="text-stone-600 mb-6">${recipe.description}</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 class="text-2xl font-semibold text-stone-800 mb-4">Ingredientes</h3>
                    <ul class="list-disc list-inside space-y-2 text-stone-700">
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                <div>
                    <h3 class="text-2xl font-semibold text-stone-800 mb-4">Pasos de Preparación</h3>
                    <ol class="list-decimal list-inside space-y-2 text-stone-700">
                        ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>
            </div>
            <div class="mt-8 text-stone-500 text-sm">
                <p>Tiempo de preparación: ${recipe.prepTime}</p>
                <p>Nivel de dificultad: <span class="font-bold">${recipe.difficulty}</span></p>
            </div>
        `;
        
        showSection('recipe-page');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Evento para el botón de menú móvil
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Exponer la función para que el onclick de los botones de las tarjetas funcione
    window.showRecipePageFromCard = (id) => {
        const recipe = findRecipeById(id);
        if (recipe) {
            showRecipePage(recipe);
        }
    };
    
    // Inicialización de la página
    loadPopularRecipes();
    loadAllRecipes(); // Cargar todas las recetas para la sección de 'Recetas'
    createCountryMenu();
});