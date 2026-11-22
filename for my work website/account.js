// GET THE HTML ELEMENTS
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");


// WHEN SIGN IN IS CLICKED
loginTab.addEventListener("click", function () {

    loginForm.hidden = false;
    registerForm.hidden = true;

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

});


// WHEN CREATE ACCOUNT IS CLICKED
registerTab.addEventListener("click", function () {

    loginForm.hidden = true;
    registerForm.hidden = false;

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

});

// SIGN IN FORM SUBMISSION
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const loginMessage = document.getElementById("loginMessage");

    loginMessage.textContent =
        "Sign-in is not available yet. Our secure login system is coming soon.";

    loginMessage.style.color = "#c9a227";
});


// CREATE ACCOUNT FORM SUBMISSION
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const registerMessage = document.getElementById("registerMessage");

    registerMessage.textContent =
        "Account registration is not available yet. Please check back soon.";

    registerMessage.style.color = "#c9a227";
});