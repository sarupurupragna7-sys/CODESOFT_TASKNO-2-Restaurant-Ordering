
const foods = [
    {
        name: "Margherita Pizza",
        description: "Classic cheese pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },
    {
        name: "Veg Burger",
        description: "Fresh and delicious burger",
        price: 129,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        name: "Pasta",
        description: "Creamy white sauce pasta",
        price: 179,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        name: "French Fries",
        description: "Crispy golden fries",
        price: 99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        name: "Sandwich",
        description: "Fresh vegetable sandwich",
        price: 119,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        name: "Chocolate Cake",
        description: "Rich chocolate dessert",
        price: 149,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    }
];

let cart = [];

// DISPLAY FOOD ITEMS
function displayFoods() {
    const container = document.getElementById("foodContainer");

    container.innerHTML = foods.map((food, index) => `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">

            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.description}</p>

                <div class="food-bottom">
                    <strong>₹${food.price}</strong>

                    <button onclick="addToCart(${index})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// ADD FOOD TO CART
function addToCart(index) {
    const existingItem = cart.find(item => item.id === index);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: index,
            name: foods[index].name,
            price: foods[index].price,
            image: foods[index].image,
            quantity: 1
        });
    }

    updateCart();
    openCart();
}

// UPDATE CART
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    let count = 0;
    let total = 0;

    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;
    });

    cartCount.textContent = count;
    cartTotal.textContent = "₹" + total;

    if (cart.length === 0) {
        cartItems.innerHTML =
            `<p class="empty-cart">Your cart is empty!</p>`;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>

            <button class="remove-item"
                onclick="removeItem(${item.id})">
                🗑
            </button>

        </div>
    `).join("");
}

// CHANGE QUANTITY
function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

// REMOVE ITEM
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// OPEN CART
function openCart() {
    document.getElementById("cartPopup").classList.add("show");
    document.getElementById("cartOverlay").classList.add("show");
}

// TOGGLE CART
function toggleCart() {
    document.getElementById("cartPopup").classList.toggle("show");
    document.getElementById("cartOverlay").classList.toggle("show");
}

// CLOSE CART OUTSIDE CLICK
function closeCartOutside(event) {
    if (event.target.id === "cartOverlay") {
        document.getElementById("cartPopup").classList.remove("show");
        document.getElementById("cartOverlay").classList.remove("show");
    }
}

// VIEW CART
function showCartDetails() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "YOUR ORDER DETAILS\n\n";
    let total = 0;

    cart.forEach(item => {
        const amount = item.price * item.quantity;

        message += `${item.name} x ${item.quantity} = ₹${amount}\n`;
        total += amount;
    });

    message += `\nTotal Amount: ₹${total}`;

    alert(message);
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Please add food items to your cart!");
        return;
    }

    alert("Your cart is ready! Order placement feature will be added next.");
}

// INITIAL LOAD
displayFoods();
updateCart();
