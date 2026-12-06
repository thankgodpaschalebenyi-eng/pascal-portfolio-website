const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
    const updateThemeToggle = () => {
        const isLightTheme = document.documentElement.dataset.theme === "light";
        const nextTheme = isLightTheme ? "dark" : "light";

        themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        themeToggle.innerHTML = isLightTheme
            ? '<i class="fa-solid fa-moon" aria-hidden="true"></i><span>Dark mode</span>'
            : '<i class="fa-solid fa-sun" aria-hidden="true"></i><span>Light mode</span>';
    };

    updateThemeToggle();

    themeToggle.addEventListener("click", () => {
        const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";

        if (nextTheme === "light") {
            document.documentElement.dataset.theme = nextTheme;
        } else {
            delete document.documentElement.dataset.theme;
        }

        try {
            localStorage.setItem("paschal-theme", nextTheme);
        } catch (error) {
            console.warn("Unable to save the selected color theme.", error);
        }

        updateThemeToggle();
    });
}
