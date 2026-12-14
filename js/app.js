let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];
function addToCart(foodId) {
    const existingItem = cart.find(item => item.id === foodId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: foodId,
            quantity: 1
        });
    }
    localStorage.setItem("foodieCart", JSON.stringify(cart));
    updateCartCount();
    alert("Food added to cart successfully!");
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    if (!cartCount) return;
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
    cartCount.textContent = totalItems;
}

function addToWishlist(foodId) {
    let wishlist = JSON.parse(
        localStorage.getItem("foodieWishlist")
    ) || [];
    if (wishlist.includes(foodId)) {
        alert("Food is already in your wishlist!");
        return;
    }
    wishlist.push(foodId);
    localStorage.setItem(
        "foodieWishlist",
        JSON.stringify(wishlist)
    );
    alert("Added to wishlist successfully!");
}

const foodContainer = document.getElementById("food-container");
function displayFoods(foodList) {
    if (!foodContainer) return;
    foodContainer.innerHTML = "";
    if (foodList.length === 0) {
        foodContainer.innerHTML = "<p>No food items found.</p>";
        return;
    }
    foodList.forEach(food => {
        const foodCard = document.createElement("div");
        foodCard.className = "food-card";
        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.category} | ⭐ ${food.rating}</p>
                <button type="button"
                    class="wishlist-btn"
                    onclick="addToWishlist(${food.id})">
                    ♡ Add to Wishlist
                </button>
                <div class="food-bottom">
                    <span class="price">₹${food.price}</span>
                    <button type="button"
                        class="add-btn"
                        onclick="addToCart(${food.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        foodContainer.appendChild(foodCard);
    });
}

if (typeof foods !== "undefined" && foodContainer) {
    displayFoods(foods);
}

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");
function searchFoods() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const filteredFoods = foods.filter(food =>
        food.name.toLowerCase().includes(searchValue) ||
        food.category.toLowerCase().includes(searchValue)
    );
    displayFoods(filteredFoods);
}

if (searchInput && searchButton) {
    searchButton.addEventListener("click", searchFoods);
    searchInput.addEventListener("input", searchFoods);

}
updateCartCount();

const menuFoodContainer = document.getElementById("menu-food-container");
const foodSearch = document.getElementById("food-search");
const priceSort = document.getElementById("price-sort");
const categoryButtons = document.querySelectorAll(".category-btn");
const foodCount = document.getElementById("food-count");
const urlParams = new URLSearchParams(window.location.search);
let selectedCategory = urlParams.get("category") || "All";
categoryButtons.forEach(button => {
    button.classList.toggle(
        "active",
        button.dataset.category === selectedCategory
    );
});
function displayMenuFoods(foodList) {
    if (!menuFoodContainer) return;
    menuFoodContainer.innerHTML = "";
    if (foodCount) {
        foodCount.textContent = `${foodList.length} Foods Found`;
    }
    if (foodList.length === 0) {
        menuFoodContainer.innerHTML = "<p>No food items found.</p>";
        return;
    }

    foodList.forEach(food => {
        const foodCard = document.createElement("div");
        foodCard.className = "food-card";
        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.category} | ⭐ ${food.rating}</p>
                <p>${food.description}</p>
                <button type="button"
                    class="wishlist-btn"
                    onclick="addToWishlist(${food.id})">
                    ♡ Add to Wishlist
                </button>
                <div class="food-bottom">
                    <span class="price">₹${food.price}</span>
                    <button type="button"
                        class="add-btn"
                        onclick="addToCart(${food.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        menuFoodContainer.appendChild(foodCard);
    });
}

function filterAndSortFoods() {
    if (!menuFoodContainer) return;
    let filteredFoods = [...foods];
    if (selectedCategory !== "All") {
        filteredFoods = filteredFoods.filter(food =>
            food.category === selectedCategory
        );
    }

    const searchValue = foodSearch.value.toLowerCase().trim();
    if (searchValue) {
        filteredFoods = filteredFoods.filter(food =>
            food.name.toLowerCase().includes(searchValue) ||
            food.category.toLowerCase().includes(searchValue) ||
            food.restaurant.toLowerCase().includes(searchValue)
        );
    }

    const sortValue = priceSort.value;
    if (sortValue === "low-high") {
        filteredFoods.sort((a, b) => a.price - b.price);
    }
    else if (sortValue === "high-low") {
        filteredFoods.sort((a, b) => b.price - a.price);
    }
    else if (sortValue === "rating") {
        filteredFoods.sort((a, b) => b.rating - a.rating);
    }
    displayMenuFoods(filteredFoods);
}

categoryButtons.forEach(button => {
    button.addEventListener("click", function() {
        categoryButtons.forEach(btn =>
            btn.classList.remove("active")
        );
        this.classList.add("active");
        selectedCategory = this.dataset.category;
        filterAndSortFoods();
    });

});

if (foodSearch) {
    foodSearch.addEventListener("input", filterAndSortFoods);
}

if (priceSort) {
    priceSort.addEventListener("change", filterAndSortFoods);
}

if (menuFoodContainer && typeof foods !== "undefined") {
    filterAndSortFoods();
}

const categoryCards = document.querySelectorAll(".category-card");
categoryCards.forEach(card => {
    card.addEventListener("click", function() {
        const category = this.dataset.category;
        window.location.href =
            `pages/menu.html?category=${encodeURIComponent(category)}`;
    });
});

function updateCategoryCounts() {
    const categoryCards = document.querySelectorAll(".category-card");
    if (typeof foods === "undefined") return;
    categoryCards.forEach(card => {
        const category = card.dataset.category;
        const countElement = card.querySelector(".category-count");
        if (!countElement) return;
        const count = foods.filter(food =>
            food.category === category
        ).length;
        countElement.textContent = count;
    });
}
updateCategoryCounts();