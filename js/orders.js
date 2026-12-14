let orders = JSON.parse(localStorage.getItem("foodieOrders")) || [];
const ordersContainer = document.getElementById("orders-container");
function displayOrders() {
    ordersContainer.innerHTML = "";
    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="empty-orders">
                <h2>No Orders Found!</h2>
                <p>You haven't placed any orders yet.</p>
                <a href="menu.html">Explore Food Menu</a>
            </div>
        `;
        return;
    }
    orders.forEach(order => {
        let orderItemsHTML = "";
        order.items.forEach(item => {
            const food = foods.find(food => food.id === item.id);
            if (food) {
                orderItemsHTML += `
                    <div class="order-item">
                        <span>${food.name} × ${item.quantity}</span>
                        <span>₹${food.price * item.quantity}</span>
                    </div>
                `;
            }
        });

        const orderCard = document.createElement("div");
        orderCard.className = "order-card";
        orderCard.innerHTML = `
            <div class="order-header">
                <div>
                    <h3>Order ID: ${order.orderId}</h3>
                    <p>${order.orderDate}</p>
                </div>
                <span class="order-status ${order.status.toLowerCase()}">
                    ${order.status}
                </span>
            </div>
            <div class="order-customer">
                <h4>Delivery Details</h4>
                <p>${order.customerName}</p>
                <p>${order.mobile}</p>
                <p>${order.address}, ${order.city} - ${order.pincode}</p>
            </div>
            <div class="order-items">
                <h4>Ordered Items</h4>
                ${orderItemsHTML}
            </div>
            <div class="order-payment">
                <p>Payment Method: ${order.paymentMethod}</p>
                <p>Subtotal: ₹${order.subtotal}</p>
                <p>Delivery Fee: ₹${order.deliveryFee}</p>
                <h3>Total: ₹${order.total}</h3>
            </div>
            ${
                order.status !== "Cancelled"
                ? `<button class="cancel-order-btn"
                    onclick="cancelOrder('${order.orderId}')">
                    Cancel Order
                   </button>`
                : ""
            }
        `;
        ordersContainer.appendChild(orderCard);
    });
}

function cancelOrder(orderId) {
    const confirmCancel = confirm(
        "Are you sure you want to cancel this order?"
    );
    if (!confirmCancel) {
        return;
    }
    const selectedOrder = orders.find(
        order => order.orderId === orderId
    );
    if (selectedOrder) {
        selectedOrder.status = "Cancelled";
        localStorage.setItem(
            "foodieOrders",
            JSON.stringify(orders)
        );
        displayOrders();
        alert("Order cancelled successfully!");
    }
}
displayOrders();