function updateCartBadge() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    let totalItems = 0;

    cart.forEach(function(product) {
        totalItems += Number(product.quantity) || 1;
    });

    const cartBadges = document.querySelectorAll(".cart-count");

    cartBadges.forEach(function(badge) {
        badge.textContent = totalItems;
    });
}


updateCartBadge();


window.addEventListener("pageshow", function() {
    updateCartBadge();
});