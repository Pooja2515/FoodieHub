let cartItems = JSON.parse(localStorage.getItem("foodieCart")) || [];
function saveCart() {
    localStorage.setItem("foodieCart", JSON.stringify(cartItems));
}
function displayCart() {
    const cartContainer = document.getElementById("cart-items");
    cartContainer.innerHTML = "";
    if (cartItems.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <h2>Your Cart is Empty!</h2>
                <p>Add some delicious food to your cart.</p>
                <a href="menu.html">Explore Menu</a>
            </div>
        `;
        updateSummary();
        updateCartCount();
        return;
    }
    cartItems.forEach(item => {
        const food = foods.find(food => food.id === item.id);
        if (!food) return;
        const cartCard = document.createElement("div");
        cartCard.className = "cart-card";
        cartCard.innerHTML = `
            <img src="${food.image}" alt="${food.name}">
            <div class="cart-food-info">
                <h3>${food.name}</h3>
                <p>${food.category}</p>
                <span class="price">₹${food.price}</span>
            </div>
            <div class="quantity-controls">
                <button onclick="decreaseQuantity(${food.id})">-</button>
                <span>${item.quantity}</span>
                <button onclick="increaseQuantity(${food.id})">+</button>
            </div>
            <div class="cart-item-total">
                <strong>₹${food.price * item.quantity}</strong>
                <button class="remove-btn"
                    onclick="removeItem(${food.id})">
                    Remove
                </button>
            </div>
        `;
        cartContainer.appendChild(cartCard);
    });
    updateSummary();
    updateCartCount();
}

function increaseQuantity(foodId) {
    const item = cartItems.find(item => item.id === foodId);
    if (item) {
        item.quantity++;
    }
    saveCart();
    displayCart();
}

function decreaseQuantity(foodId) {
    const item = cartItems.find(item => item.id === foodId);
    if (item) {
        if (item.quantity > 1) {
            item.quantity--;
        } else {
            removeItem(foodId);
            return;
        }
    }
    saveCart();
    displayCart();
}

function removeItem(foodId) {
    cartItems = cartItems.filter(item => item.id !== foodId);
    saveCart();
    displayCart();
}

function updateSummary() {
    let subtotal = 0;
    cartItems.forEach(item => {
        const food = foods.find(food => food.id === item.id);
        if (food) {
            subtotal += food.price * item.quantity;
        }
    });

    const deliveryFee = subtotal > 0 ? 40 : 0;
    const total = subtotal + deliveryFee;
    document.getElementById("subtotal").textContent = `₹${subtotal}`;
    document.getElementById("delivery-fee").textContent = `₹${deliveryFee}`;
    document.getElementById("total").textContent = `₹${total}`;
}

function updateCartCount() {
    const count = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );
    document.getElementById("cart-count").textContent = count;
}

function goToCheckout() {
    if (cartItems.length === 0) {
        alert("Your cart is empty. Please add food items first.");
        return;
    }
    window.location.href = "checkout.html";
}
displayCart();