import { getCardsFromStorage } from "./storage.js";
import { createCardHTML }  from "../htmlRender/createCardHTML.js";

function renderCardSlider(){

    const allCards = getCardsFromStorage();// Получаем все карточки из localStorage

    // Фильтруем: оставляем только товары дня (goodsOfDay = true)
    const goodsOfDayCards = allCards.filter(card => card.goodsOfDay === true);
    if (goodsOfDayCards.length === 0) {
        console.log('Нет товаров дня для отображения');
        return;
    }
    const swiperWrapper = document.querySelector('.swiper-wrapper');
    // Очищаем контейнер
    swiperWrapper.innerHTML = '';
    // Создаём слайды для каждого товара дня
    goodsOfDayCards.forEach(card => {
        // Создаём элемент <li>
        const slideItem = document.createElement('li');
        
        // Добавляем классы 
        slideItem.classList.add('day-products__item');
        slideItem.classList.add('swiper-slide');
        
        // Вставляем HTML карточки
        slideItem.innerHTML = createCardHTML(card);
        
        // Добавляем в контейнер
        swiperWrapper.appendChild(slideItem);
    });

}

// Функция для инициализации Swiper слайдера
function initSwiperSlider(){
   
     // Инициализируем Swiper
    const swiper = new Swiper('.day-products__slider', {
        // Количество видимых слайдов (по макету 4)
        slidesPerView: 4,
        
        // Отступы между слайдами (в пикселях)
        spaceBetween: 20,
        
        // Навигация (стрелки)
        navigation: {
            nextEl: '.day-products__navigation-btn--next',
            prevEl: '.day-products__navigation-btn--prev',
        },
        
        // Базовые настройки
        loop: true,           // бесконечная прокрутка
        speed: 500,           // скорость анимации (мс)
        
        // Адаптивность
        breakpoints: {
            1200: {
                slidesPerView: 4,
                spaceBetween: 20
            },
            992: {
                slidesPerView: 3,
                spaceBetween: 15
            },
            768: {
                slidesPerView: 2,
                spaceBetween: 10
            },
            480: {
                slidesPerView: 1,
                spaceBetween: 10
            }
        },
        
        // Дополнительные настройки
        grabCursor: true,
        touchRatio: 1,
        slidesPerGroup: 1,
        
        
    });
    return swiper;
}

// функция (отрисовка + инициализация)
export function initSlider() {
    renderCardSlider();
    initSwiperSlider();
}

