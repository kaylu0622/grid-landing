"use strict";
const headerButton = document.querySelector(".header-button");
const menuOverlay = document.querySelector(".menu-overlay");
if (headerButton && menuOverlay) {
    headerButton.addEventListener('click', () => {
        document.body.classList.toggle("menu-open");
    });
}
//# sourceMappingURL=index.js.map