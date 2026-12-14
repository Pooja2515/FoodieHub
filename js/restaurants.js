const restaurants = [
    {
        id: 1,
        name: "Spice Garden",
        cuisine: "Indian",
        rating: 4.8,
        deliveryTime: "30-40 min",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600"
    },

    {
        id: 2,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.6,
        deliveryTime: "25-35 min",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },

    {
        id: 3,
        name: "Burger House",
        cuisine: "Fast Food",
        rating: 4.5,
        deliveryTime: "20-30 min",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600"
    },

    {
        id: 4,
        name: "Dragon Kitchen",
        cuisine: "Chinese",
        rating: 4.3,
        deliveryTime: "30-40 min",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600"
    },

    {
        id: 5,
        name: "Royal Biryani House",
        cuisine: "Indian",
        rating: 4.9,
        deliveryTime: "35-45 min",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600"
    },

    {
        id: 6,
        name: "Italian Kitchen",
        cuisine: "Italian",
        rating: 4.7,
        deliveryTime: "25-35 min",
        image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600"
    }

];

const restaurantContainer =
    document.getElementById("restaurant-container");
const searchInput =
    document.getElementById("restaurant-search");
const cuisineFilter =
    document.getElementById("cuisine-filter");
const ratingFilter =
    document.getElementById("rating-filter");
const restaurantCount =
    document.getElementById("restaurant-count");

function displayRestaurants(restaurantList) {
    restaurantContainer.innerHTML = "";
    restaurantCount.textContent =
        `${restaurantList.length} Restaurants Found`;
    if (restaurantList.length === 0) {
        restaurantContainer.innerHTML = `
            <div class="no-restaurants">
                <h3>No Restaurants Found</h3>
                <p>Try searching with another name or filter.</p>
            </div>
        `;
        return;
    }

    restaurantList.forEach(restaurant => {
        const card = document.createElement("div");
        card.className = "restaurant-item";
        card.innerHTML = `
            <img src="${restaurant.image}"
                 alt="${restaurant.name}">
            <div class="restaurant-details">
                <h3>${restaurant.name}</h3>
                <p>${restaurant.cuisine} Cuisine</p>
                <div class="restaurant-meta">
                    <span class="restaurant-rating">
                        ⭐ ${restaurant.rating}
                    </span>
                    <span class="restaurant-time">
                        🕒 ${restaurant.deliveryTime}
                    </span>
                </div>
                <a href="menu.html?restaurant=${restaurant.id}"
                   class="menu-link">
                    View Menu →
                </a>
            </div>
        `;
        restaurantContainer.appendChild(card);
    });
}

function filterRestaurants() {
    const searchValue =
        searchInput.value.toLowerCase().trim();
    const selectedCuisine =
        cuisineFilter.value;
    const minimumRating =
        Number(ratingFilter.value);
    const filteredRestaurants = restaurants.filter(restaurant => {
        const matchesSearch =
            restaurant.name.toLowerCase().includes(searchValue) ||
            restaurant.cuisine.toLowerCase().includes(searchValue);
        const matchesCuisine =
            selectedCuisine === "all" ||
            restaurant.cuisine === selectedCuisine;
        const matchesRating =
            restaurant.rating >= minimumRating;
        return matchesSearch &&
               matchesCuisine &&
               matchesRating;
    });
    displayRestaurants(filteredRestaurants);
}
searchInput.addEventListener("input", filterRestaurants);
cuisineFilter.addEventListener("change", filterRestaurants);
ratingFilter.addEventListener("change", filterRestaurants);
displayRestaurants(restaurants);