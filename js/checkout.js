const cartItems = JSON.parse(localStorage.getItem("foodieCart")) || [];
const checkoutItems = document.getElementById("checkout-items");
let subtotal = 0;
function displayCheckoutSummary() {
    checkoutItems.innerHTML = "";
    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        window.location.href = "menu.html";
        return;
    }
    cartItems.forEach(item => {
        const food = foods.find(food => food.id === item.id);
        if (!food) return;
        const itemTotal = food.price * item.quantity;
        subtotal += itemTotal;
        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <span>${food.name} × ${item.quantity}</span>
                <strong>₹${itemTotal}</strong>
            </div>
        `;
    });
    const deliveryFee = subtotal > 0 ? 40 : 0;
    const total = subtotal + deliveryFee;
    document.getElementById("checkout-subtotal").textContent = `₹${subtotal}`;
    document.getElementById("checkout-delivery").textContent = `₹${deliveryFee}`;
    document.getElementById("checkout-total").textContent = `₹${total}`;
}
displayCheckoutSummary();
document.getElementById("checkout-form").addEventListener("submit", function(event) {
    event.preventDefault();
    const customerName = document.getElementById("customer-name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const pincode = document.getElementById("pincode").value.trim();
    const paymentMethod = document.querySelector(
        'input[name="payment"]:checked'
    ).value;
    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }
    if (!/^[0-9]{6}$/.test(pincode)) {
        alert("Please enter a valid 6-digit PIN code.");
        return;
    }
    const deliveryFee = subtotal > 0 ? 40 : 0;
    const total = subtotal + deliveryFee;
    const order = {
        orderId: "FH" + Date.now(),
        customerName: customerName,
        mobile: mobile,
        email: email,
        address: address,
        city: city,
        pincode: pincode,
        paymentMethod: paymentMethod,
        items: cartItems,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        total: total,
        orderDate: new Date().toLocaleString(),
        status: "Confirmed"
    };
    let orders = JSON.parse(localStorage.getItem("foodieOrders")) || [];
    orders.push(order);
    localStorage.setItem("foodieOrders", JSON.stringify(orders));
    localStorage.removeItem("foodieCart");
    alert("Order placed successfully!");
    window.location.href = "orders.html";
});