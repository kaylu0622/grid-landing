const headerButton =
  document.querySelector<HTMLButtonElement>(".header-button");

const menuOverlay = document.querySelector<HTMLElement>(".menu-overlay");

if (headerButton && menuOverlay) {
  headerButton.addEventListener('click', () => {
    let isOpen = document.body.classList.toggle("menu-open");
    console.log(isOpen)
  })
}