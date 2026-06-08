export default function burgerMenu() {
    const burgerBtn = document.querySelector('.header__catalog-btn');
    const menu = document.querySelector('.main-menu'); 
    const menuClose = document.querySelector('.main-menu__close');

    burgerBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        menu.classList.add("main-menu--active")  
    });

    menuClose.addEventListener('click', function () {
        menu.classList.remove("main-menu--active")  
    });
}