let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}


function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let totalItems = 0;


    cart.forEach(function(product, index) {

        product.price = Number(product.price);
        product.quantity = Number(product.quantity) || 1;

        total += product.price * product.quantity;
        totalItems += product.quantity;


        const item = document.createElement("div");

        item.className = "cart-item";


        item.innerHTML = `
            <div>
                <h3>${product.name}</h3>
                <p>₦${product.price.toLocaleString()}</p>
            </div>

            <div class="quantity-controls">

                <button class="decrease-btn">−</button>

                <span>${product.quantity}</span>

                <button class="increase-btn">+</button>

            </div>

            <button class="remove-btn">Remove</button>
        `;


        const decreaseBtn = item.querySelector(".decrease-btn");
        const increaseBtn = item.querySelector(".increase-btn");
        const removeBtn = item.querySelector(".remove-btn");


        increaseBtn.addEventListener("click", function() {

            product.quantity += 1;

            saveCart();

            displayCart();

        });


        decreaseBtn.addEventListener("click", function() {

            if (product.quantity > 1) {

                product.quantity -= 1;

            } else {

                cart.splice(index, 1);

            }

            saveCart();

            displayCart();

        });


        removeBtn.addEventListener("click", function() {

            cart.splice(index, 1);

            saveCart();

            displayCart();

        });


        cartItems.appendChild(item);

    });


    cartCount.textContent = totalItems;

    cartTotal.textContent = "₦" + total.toLocaleString();

    updateCartBadge();
}


clearCartBtn.addEventListener("click", function() {

    cart = [];

    saveCart();

    displayCart();

});


displayCart();

window.addEventListener("pageshow", function() {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
    displayCart();
});