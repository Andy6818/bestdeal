let products = [];

let cart = [];

// Get products from server
async function loadProducts() {

    const response = await fetch("/api/products");

    products = await response.json();

    displayProducts();

}

// Display products
function displayProducts() {

    const container = document.getElementById("products");

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `

            <div class="product">

                <h3>${product.name}</h3>

                <p>$${product.price}</p >

                <button onclick="addToCart(${product.id})">

                    Add to Cart

                </button>

            </div>

        `;

    });

}

// Add products to cart
function addToCart(id) {

    let item = cart.find(p => p.productId === id);

    if (item) {

        item.quantity++;

    } else {

        cart.push({

            productId: id,

            quantity: 1

        });

    }

    displayCart();

}

// Display shopping cart
function displayCart() {

    const container = document.getElementById("cart");

    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const product = products.find(
            p => p.id === item.productId
        );

        const subtotal = product.price * item.quantity;

        total += subtotal;

        container.innerHTML += `

            <div>

                ${product.name}

                $${product.price}

                <button onclick="changeQuantity(${product.id}, -1)">
                    -
                </button>

                ${item.quantity}

                <button onclick="changeQuantity(${product.id}, 1)">
                    +
                </button>

                <button onclick="removeItem(${product.id})">
                    Delete
                </button>

                <p>Subtotal: $${subtotal}</p >

            </div>

        `;

    });

    document.getElementById("total").innerText =
        "Total: $" + total;

}

// Increase or decrease quantity
function changeQuantity(id, amount) {

    const item = cart.find(p => p.productId === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeItem(id);

    } else {

        displayCart();

    }

}

// Delete cart item
function removeItem(id) {

    cart = cart.filter(p => p.productId !== id);

    displayCart();

}

// Submit customer form and shopping cart
document.getElementById("checkoutForm")
.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    const orderData = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        address: document.getElementById("address").value,

        items: cart

    };

    try {

        const response = await fetch("/api/orders", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(orderData)

        });

        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message);

        }

        document.getElementById("message").innerText =
            result.message + " Order ID: " + result.orderId;

        // Clear cart after successful submission
        cart = [];

        displayCart();

        this.reset();

    } catch (error) {

        document.getElementById("message").innerText =
            error.message;

    }

});

// Load website products
loadProducts();