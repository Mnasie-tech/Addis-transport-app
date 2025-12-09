// SHOW MODAL
function showModal(title, text) {
    document.getElementById("modal-title").innerText = title;
    document.getElementById("modal-text").innerText = text;
    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// BOOK RIDE
function bookRide() {
    let pickup = document.getElementById("pickup").value;
    let destination = document.getElementById("destination").value;

    if (pickup === "" || destination === "") {
        document.getElementById("ride-status").innerText = "Please choose both locations.";
        return;
    }

    let ride = {
        type: "Ride",
        pickup,
        destination
    };

    saveOrder(ride);

    showModal("Ride Booked",
        `Your ride from ${pickup} to ${destination} is confirmed. Driver is on the way!`
    );
}

// SEND DELIVERY
function sendDelivery() {
    let pickup = document.getElementById("delivery-pickup").value;
    let destination = document.getElementById("delivery-drop").value;
    let packageDetails = document.getElementById("package").value;

    if (pickup === "" || destination === "" || packageDetails === "") {
        document.getElementById("delivery-status").innerText = "Please fill all fields.";
        return;
    }

    let delivery = {
        type: "Delivery",
        pickup,
        destination,
        packageDetails
    };

    saveOrder(delivery);

    showModal("Delivery Created",
        `Package will go from ${pickup} to ${destination}.`
    );
}

// SAVE ORDER FOR DRIVER
function saveOrder(order) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);
    localStorage.setItem("orders", JSON.stringify(orders));
}

// DRIVER PAGE ORDER LIST
if (window.location.pathname.includes("driver.html")) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let container = document.getElementById("orders");

    if (orders.length === 0) {
        container.innerHTML = "<p>No orders yet.</p>";
    } else {
        orders.forEach(order => {
            container.innerHTML += `
                <div class="section">
                    <h3>${order.type}</h3>
                    <p><strong>Pickup:</strong> ${order.pickup}</p>
                    <p><strong>Destination:</strong> ${order.destination}</p>
                    ${order.type === "Delivery" ? `<p><strong>Package:</strong> ${order.packageDetails}</p>` : ""}
                </div>
            `;
        });
    }
}
