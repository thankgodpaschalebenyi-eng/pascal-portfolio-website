const products = [
    {
        id: 1,
        name: "Classic Senator Outfit",
        price: 85000,
        category: "TRADITIONAL WEAR",
        description: "A stylish senator outfit made with quality materials for a clean and elegant look.",
        image: "./tailorimage/WhatsApp Image 2026-09-10 at 2.41.34 AM (2).jpeg"
    },

    {
        id: 2,
        name: "Premium Agbada",
        price: 120000,
        category: "TRADITIONAL WEAR",
        description: "A premium traditional Agbada designed with quality fabric and a sophisticated finish.",
        image: "./tailorimage/WhatsApp Image 2026-09-10 at 2.41.32 AM.jpeg"
    },

    {
        id: 3,
        name: "Elegant Native Dress",
        price: 75000,
        category: "WOMEN",
        description: "A beautiful native dress combining comfort, quality and modern African fashion.",
        image: "./tailorimage/WhatsApp Image 2026-09-10 at 2.41.51 AM.jpeg"
    },

    {
        id: 4,
        name: "Luxury Kaftan",
        price: 95000,
        category: "TRADITIONAL WEAR",
        description: "A luxurious Kaftan crafted for a comfortable fit with a stylish and elegant appearance.",
        image: "./tailorimage/WhatsApp Image 2026-09-10 at 2.41.35 AM (2).jpeg"
    }
];

const urlParams = new URLSearchParams(window.location.search);

const productId = Number(urlParams.get("id"));

const product = products.find(function(item) {
    return item.id === productId;
});

document.querySelector(".product-info h1").textContent = product.name;

document.querySelector(".product-price").textContent =
    "₦" + product.price.toLocaleString();

document.querySelector(".product-category").textContent =
    product.category;

document.querySelector(".product-description").textContent =
    product.description;

document.querySelector(".product-image").style.backgroundImage =
    `url("${product.image}")`;

    let quantity = 1;

const quantityValue = document.getElementById("quantityValue");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");


increaseBtn.addEventListener("click", function() {

    quantity += 1;

    quantityValue.textContent = quantity;

});


decreaseBtn.addEventListener("click", function() {

    if (quantity > 1) {

        quantity -= 1;

        quantityValue.textContent = quantity;

    }

});

const addToCartBtn = document.getElementById("addToCartBtn");

addToCartBtn.addEventListener("click", function() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find(function(item) {
        return item.name === product.name;
    });

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            quantity: quantity
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartBadge();

    alert(product.name + " added to cart!");
});