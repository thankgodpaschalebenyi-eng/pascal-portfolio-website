// ====================================
// PRODUCT DATA
// ====================================

const products = [
    {
        name: "Classic Senator Outfit",
        price: 85000,
        category: "traditional"
    },
    {
        name: "Premium Agbada",
        price: 120000,
        category: "traditional"
    },
    {
        name: "Elegant Native Dress",
        price: 75000,
        category: "women"
    },
    {
        name: "Luxury Kaftan",
        price: 95000,
        category: "traditional"
    }
];


// ====================================
// ADD PRODUCTS TO CART
// ====================================

const cartButtons = document.querySelectorAll(
    ".shop-product-info button"
);

cartButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const product = products[index];

        if (!product) return;

        const existingProduct = cart.find(function(item) {
            return item.name === product.name;
        });

        if (existingProduct) {

            existingProduct.quantity =
                (Number(existingProduct.quantity) || 1) + 1;

        } else {

            cart.push({
                name: product.name,
                price: product.price,
                quantity: 1
            });

        }

        localStorage.setItem("cart", JSON.stringify(cart));

        if (typeof updateCartBadge === "function") {
            updateCartBadge();
        }

        alert(product.name + " added to cart!");

    });

});


// ====================================
// SEARCH AND CATEGORY FILTERING
// ====================================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const productCards = document.querySelectorAll(
    ".shop-product-card"
);

const filterButtons = document.querySelectorAll(
    ".shop-filter button"
);

const noProducts = document.getElementById("noProducts");

let selectedCategory = "all";


// Filter products using both search and category
function filterProducts() {

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    let foundProduct = false;

    productCards.forEach(function(card) {

        const productName = card
            .querySelector("h3")
            .textContent.toLowerCase();

        const product = products.find(function(item) {
            return item.name.toLowerCase() === productName;
        });

        const matchesSearch = productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            (product && product.category === selectedCategory);

        if (matchesSearch && matchesCategory) {

            card.style.display = "";
            foundProduct = true;

        } else {

            card.style.display = "none";

        }

    });

    if (noProducts) {
        noProducts.style.display = foundProduct ? "none" : "block";
    }

}


// Search button
if (searchBtn) {
    searchBtn.addEventListener("click", filterProducts);
}

// Live search
if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}


// ====================================
// SHOP CATEGORY BUTTONS
// ====================================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.textContent
            .toLowerCase()
            .trim();

        if (selectedCategory === "all") {
            selectedCategory = "all";
        }

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});


// ====================================
// CATEGORY LINKS FROM CATEGORIES PAGE
// ====================================

const urlParameters = new URLSearchParams(
    window.location.search
);

const requestedCategory = urlParameters.get("category");

const allowedCategories = [
    "all",
    "men",
    "women",
    "traditional",
    "accessories"
];

if (
    requestedCategory &&
    allowedCategories.includes(requestedCategory.toLowerCase())
) {

    selectedCategory = requestedCategory.toLowerCase();

    // Update the active category button
    filterButtons.forEach(function(button) {

        const buttonCategory = button.textContent
            .toLowerCase()
            .trim();

        button.classList.remove("active");

        if (buttonCategory === selectedCategory) {
            button.classList.add("active");
        }

    });

    // Display the products for the selected category
    filterProducts();

}if (
    requestedCategory &&
    allowedCategories.includes(requestedCategory.toLowerCase())
) {

    selectedCategory = requestedCategory.toLowerCase();

    // Update the active category button
    filterButtons.forEach(function(button) {

        const buttonCategory = button.textContent
            .toLowerCase()
            .trim();

        button.classList.remove("active");

        if (buttonCategory === selectedCategory) {
            button.classList.add("active");
        }

    });

    // Display the products for the selected category
    filterProducts();

}