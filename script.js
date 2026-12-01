// Product details stored in JavaScript objects

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "⌚"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "👟"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "🎒"
    },
    {
        id: 5,
        name: "Camera",
        price: 4999,
        image: "📷"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 799,
        image: "🕶️"
    }
];

let cart = [];

// Display products

function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    products.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);
    });
}

// Add product to cart

function addToCart(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const cartItem = cart.find(function(item) {
        return item.id === productId;
    });

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }

    displayCart();
}

// Display cart items

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(function(item) {

        total = total + item.price * item.quantity;
        count = count + item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <span>${item.name} - ₹${item.price}</span>

            <div>
                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                ${item.quantity}
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    document.getElementById("cart-count").textContent = count;

    document.getElementById("total-price").textContent = total;
}

// Change product quantity

function changeQuantity(productId, change) {

    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (item) {
        item.quantity = item.quantity + change;

        if (item.quantity <= 0) {
            removeItem(productId);
        } else {
            displayCart();
        }
    }
}

// Remove product

function removeItem(productId) {

    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    displayCart();
}

// Checkout modal

const checkoutButton = document.getElementById("checkout-btn");

checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const modal = document.getElementById("checkout-modal");

    const details = document.getElementById("checkout-details");

    details.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {

        total = total + item.price * item.quantity;

        const p = document.createElement("p");

        p.textContent = item.name + " x " + item.quantity +
            " = ₹" + (item.price * item.quantity);

        details.appendChild(p);
    });

    document.getElementById("checkout-total").textContent = total;

    modal.style.display = "block";
});

// Close modal

document.getElementById("close-modal").addEventListener("click", function() {

    document.getElementById("checkout-modal").style.display = "none";

});

// Confirm order preview

document.getElementById("confirm-btn").addEventListener("click", function() {

    alert("Order preview confirmed! Thank you for shopping.");

    cart = [];

    displayCart();

    document.getElementById("checkout-modal").style.display = "none";

});

// Start application

displayProducts();

displayCart();