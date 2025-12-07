document.addEventListener("DOMContentLoaded", () => {
    // Home aur Product page dono ke liye selector
    const elements = document.querySelectorAll(".fade-up, .rise");

    elements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add("show");
        }, index * 150);
    });
});
