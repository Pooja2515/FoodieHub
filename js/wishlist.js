let wishlist = JSON.parse(localStorage.getItem("foodieWishlist")) || [];
function saveWishlist() {
    localStorage.setItem(
        "foodieWishlist",
        JSON.stringify(wishlist)
    );
}

function displayWishlist() {
    const wishlistContainer = document.getElementById("wishlist-container");
    if (!wishlistContainer) return;
    wishlistContainer.innerHTML = "";
    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = `
            <div class="empty-wishlist">
                <h2>Your Wishlist is Empty!</h2>
                <p>Add your favourite food items here.</p>
                <a href="menu.html">Explore Menu</a>
            </div>
        `;
        return;
    }
    wishlist.forEach(foodId => {
        const food = foods.find(food => food.id === foodId);
        if (!food) return;
        const foodCard = document.createElement("div");
        foodCard.className = "food-card";
        foodCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.category} | ⭐ ${food.rating}</p>
                <div class="food-bottom">
                    <span class="price">₹${food.price}</span>
                    <button class="add-btn"
                        onclick="addWishlistToCart(${food.id})">
                        Add to Cart
                    </button>
                </div>
                <button class="remove-wishlist-btn"
                    onclick="removeFromWishlist(${food.id})">
                    ❤️ Remove from Wishlist
                </button>
            </div>
        `;
        wishlistContainer.appendChild(foodCard);
    });
}

function removeFromWishlist(foodId) {
    wishlist = wishlist.filter(id => id !== foodId);
    saveWishlist();
    displayWishlist();
}

function addWishlistToCart(foodId) {
    let cart = JSON.parse(localStorage.getItem("foodieCart")) || [];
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
    alert("Food added to cart successfully!");
}
displayWishlist();