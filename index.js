"use strict";
const headerButton = document.querySelector(".header-button");
const menuOverlay = document.querySelector(".menu-overlay");
if (headerButton && menuOverlay) {
    const closeMenu = () => {
        document.body.classList.remove("menu-open");
        headerButton.setAttribute("aria-label", "Open menu");
        headerButton.setAttribute("aria-expanded", "false");
    };
    headerButton.addEventListener("click", () => {
        const isOpen = document.body.classList.toggle("menu-open");
        if (isOpen) {
            headerButton.setAttribute("aria-label", "Close menu");
            headerButton.setAttribute("aria-expanded", "true");
        }
        else {
            closeMenu();
        }
    });
    menuOverlay.addEventListener("click", () => {
        closeMenu();
    });
}
//# sourceMappingURL=index.js.map