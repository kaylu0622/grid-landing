const headerButton =
  document.querySelector<HTMLButtonElement>(".header-button");

const menuOverlay = document.querySelector<HTMLElement>(".menu-overlay");

if (headerButton && menuOverlay) {
  headerButton.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu-open");
    if (isOpen) {
      headerButton.setAttribute("aria-label", "Close Menu");
      headerButton.setAttribute("aria-expanded", "true");
    } else {
      headerButton.setAttribute("aria-label", "Open Menu");
      headerButton.setAttribute("aria-expanded", "false");
    }
  });
}
