const headerButton =
  document.querySelector<HTMLButtonElement>(".header-button");

const menuOverlay = document.querySelector<HTMLElement>(".menu-overlay");

if (headerButton && menuOverlay) {
  headerButton.addEventListener('click', () => {
    document.body.classList.toggle("menu-open");
  })
}