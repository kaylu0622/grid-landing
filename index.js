"use strict";
const headerButton = document.querySelector(".header-button");
const menuOverlay = document.querySelector(".menu-overlay");
if (headerButton && menuOverlay) {
    function closeMenu() {
        document.body.classList.remove("menu-open");
    }
    headerButton.addEventListener("click", () => {
        const isOpen = document.body.classList.toggle("menu-open");
        if (isOpen) {
            headerButton.setAttribute("aria-label", "Close menu");
            headerButton.setAttribute("aria-expanded", "true");
        }
        else {
            headerButton.setAttribute("aria-label", "Open menu");
            headerButton.setAttribute("aria-expanded", "false");
        }
    });
    menuOverlay.addEventListener("click", () => {
        closeMenu();
    });
}
//# sourceMappingURL=index.js.map