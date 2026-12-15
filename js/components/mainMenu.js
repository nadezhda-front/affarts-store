export function menuOpen() {
    const burgerBtn = document.querySelector('.header__catalog-btn');
    const mainMenu = document.querySelector('.main-menu');

    if (!burgerBtn || !mainMenu) return;

    burgerBtn.addEventListener("click", (e) => {
        e.preventDefault();
        mainMenu.classList.add("main-menu--active");
    })
}

export function menuClose() {
    const closeBtn = document.querySelector('.main-menu__close');
    const mainMenu = document.querySelector('.main-menu');

    if (!closeBtn || !mainMenu) return;

    closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        mainMenu.classList.remove("main-menu--active");
    })
}