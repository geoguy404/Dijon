
const themeCheckbox = document.getElementById("theme-checkbox");

themeCheckbox.addEventListener("change", () => {
    const root = document.documentElement;

    const isDark = root.dataset.theme !== "light";

    root.dataset.theme = isDark ? "light" : "dark";


    drawScene();
});