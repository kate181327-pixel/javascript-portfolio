import  mainRenderCard from "./components/renderCard.js"
import menuCity from "./components/menuCity.js"
import accordionQuestions from "./components/accordionQuestions.js"
import burgerMenu from "./components/burgerMenu.js"
import formValidation from "./components/form.js";
import { initCardsInStorage }  from "./components/storage.js";
import { initSlider } from "./components/slider.js";
import { sortCards } from "./components/sort.js";
import quantityProduct from "./components/productFilter.js"
import { basketBtn } from "./components/basket.js"
import { cardBasketBtn } from "./components/basket.js"
import { deleteCardBasket} from "./components/basket.js"
import {filtersProduct} from "./components/productFilter.js"

window.addEventListener('DOMContentLoaded', async () => {
    // Инициализируем localStorage
    await initCardsInStorage();

    // Рендерим основные карточки
    mainRenderCard();

    //Инициализируем слайдер (отрисовка товаров дня + Swiper)
    initSlider();

    //количество товаров рядом с чекбоксом
    quantityProduct();

    ///функия меню города
    menuCity();

    ///функция блока вопро-ответ
    accordionQuestions();
    
    //функция бургерного меню
    burgerMenu()

    ///функция формы
    formValidation()

    ////функции корзины
    basketBtn();
    cardBasketBtn();
    deleteCardBasket()

    //функция фильтрации
    filtersProduct()

     //функция сортировки
    sortCards()   

});

