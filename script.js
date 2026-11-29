// Pizza details
const pizzas = [
    {
        id: 1,
        name: "Margherita",
        category: "Veg",
        price: 199,
        description: "Classic cheese pizza with fresh tomatoes.",
        image: "images/pizza1.jpg"
    },
    {
        id: 2,
        name: "Farmhouse",
        category: "Veg",
        price: 299,
        description: "Loaded with onion, capsicum and vegetables.",
        image: "images/pizza2.jpg"
    },
    {
        id: 3,
        name: "Paneer Tikka",
        category: "Veg",
        price: 329,
        description: "Delicious paneer tikka with spicy toppings.",
        image: "images/pizza3.jpg"
    },
    {
        id: 4,
        name: "Pepperoni",
        category: "Non-Veg",
        price: 399,
        description: "Classic pepperoni pizza with melted cheese.",
        image: "images/pizza4.jpg"
    },
    {
        id: 5,
        name: "Chicken Supreme",
        category: "Non-Veg",
        price: 449,
        description: "Loaded with chicken and delicious toppings.",
        image: "images/pizza5.jpg"
    },
    {
        id: 6,
        name: "BBQ Chicken",
        category: "Non-Veg",
        price: 429,
        description: "BBQ chicken pizza with smoky flavours.",
        image: "images/pizza6.jpg"
    }
];


// Cart and category variables
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let selectedCategory = "All";


// Getting HTML elements
const pizzaContainer = document.getElementById("pizza-container");
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");


// Display pizzas
function displayPizzas() {

    const searchText = document.getElementById("search-input").value.toLowerCase();

    const filteredPizzas = pizzas.filter(function(pizza) {

        const matchesCategory = selectedCategory === "All" ||
            pizza.category === selectedCategory;

        const matchesSearch = pizza.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    pizzaContainer.innerHTML = "";

    if (filteredPizzas.length === 0) {
        pizzaContainer.innerHTML = '<p class="no-pizzas">No pizzas found.</p>';
        return;
    }

    filteredPizzas.forEach(function(pizza) {

        pizzaContainer.innerHTML += `
            <div class="pizza-card">
                <img src="${pizza.image}" alt="${pizza.name}">

                <div class="pizza-info">
                    <h3>${pizza.name}</h3>
                    <p>${pizza.description}</p>

                    <div class="pizza-bottom">
                        <span class="pizza-price">₹${pizza.price}</span>

                        <button class="add-button" onclick="addToCart(${pizza.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}


// Save cart in LocalStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


// Add pizza to cart
function addToCart(id) {

    const pizza = pizzas.find(function(item) {
        return item.id === id;
    });

    const existingItem = cart.find(function(item) {
        return item.id === id;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...pizza,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    alert(pizza.name + " added to cart!");
}


// Update cart
function updateCart() {

    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty!</p>';
    }

    cart.forEach(function(item) {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <strong>₹${item.price * item.quantity}</strong>

                <button class="remove-button" onclick="removeItem(${item.id})">
                    Remove
                </button>

            </div>
        `;
    });

    cartCount.textContent = count;
    cartTotal.textContent = total;

    saveCart();
}


// Change pizza quantity
function changeQuantity(id, change) {

    const item = cart.find(function(pizza) {
        return pizza.id === id;
    });

    if (item) {

        item.quantity += change;

        if (item.quantity <= 0) {
            cart = cart.filter(function(pizza) {
                return pizza.id !== id;
            });
        }
    }

    updateCart();
}


// Remove item from cart
function removeItem(id) {

    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    updateCart();
}


// Cart button
document.getElementById("cart-button").addEventListener("click", function() {

    document.getElementById("cart-section").style.display = "block";

    document.getElementById("checkout-section").style.display = "none";

    document.getElementById("cart-section").scrollIntoView({
        behavior: "smooth"
    });
});


// Checkout button
document.getElementById("checkout-button").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkout-section").style.display = "block";

    document.getElementById("checkout-section").scrollIntoView({
        behavior: "smooth"
    });
});


// Checkout form
document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderId = "PH" + Date.now().toString().slice(-6);

    document.getElementById("order-id").textContent = orderId;

    document.getElementById("cart-section").style.display = "none";

    document.getElementById("checkout-section").style.display = "none";

    document.getElementById("confirmation-section").style.display = "block";

    cart = [];

    updateCart();

    this.reset();

    document.getElementById("confirmation-section").scrollIntoView({
        behavior: "smooth"
    });
});


// Continue shopping button
document.getElementById("continue-button").addEventListener("click", function() {

    document.getElementById("confirmation-section").style.display = "none";

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
});


// Search pizzas
document.getElementById("search-input").addEventListener("input", function() {
    displayPizzas();
});


// Category buttons
document.querySelectorAll(".category-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelectorAll(".category-btn").forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        displayPizzas();
    });
});


// Mobile menu
document.getElementById("menu-toggle").addEventListener("click", function() {

    document.querySelector(".nav-links").classList.toggle("show");
});


// Close mobile menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        document.querySelector(".nav-links").classList.remove("show");
    });
});


// Display pizzas and update cart when website loads
displayPizzas();
updateCart();