
const themeCheckbox = document.getElementById("theme-checkbox");
const clbt1 = document.getElementById("clBt-1");
const clbt2 = document.getElementById("clBt-2");
const clbt3 = document.getElementById("clBt-3");
const clbt4 = document.getElementById("clBt-4");

clbt1.textContent = clbt1.dataset.color;
clbt2.textContent = clbt2.dataset.color;
clbt3.textContent = clbt3.dataset.color;
clbt4.textContent = clbt4.dataset.color;

themeCheckbox.addEventListener("change", () => {
    const root = document.documentElement;

    const isDark = root.dataset.theme !== "light";

    root.dataset.theme = isDark ? "light" : "dark";


    drawScene();
});

clbt1.addEventListener("click", () => {
    copyToClipboard(clbt1.dataset.color);
});

clbt2.addEventListener("click", () => {
    copyToClipboard(clbt2.dataset.color);
});

clbt3.addEventListener("click", () => {
    copyToClipboard(clbt3.dataset.color);
});

clbt4.addEventListener("click", () => {
    copyToClipboard(clbt4.dataset.color);
});

let toastTimeout;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
        toast.classList.remove("show");
    }, 1000);
}


async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast("Copied to clipboard!");
    } catch (error) {
        showToast("Copy failed!");
        console.error(error);
    }
}
