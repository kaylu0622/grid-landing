"use strict";
const headerButton = document.querySelector(".header-button");
const menuOverlay = document.querySelector(".menu-overlay");
if (headerButton && menuOverlay) {
    headerButton.addEventListener('click', () => {
        let isOpen = document.body.classList.toggle("menu-open");
        let btnArialabel = headerButton.attributes.getNamedItem("aria-label");
        if (isOpen && btnArialabel) {
            btnArialabel.value = "Close Menu";
        }
    });
}
//# sourceMappingURL=index.js.map