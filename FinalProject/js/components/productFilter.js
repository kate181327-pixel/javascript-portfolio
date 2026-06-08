import { getCardsFromStorage}  from "./storage.js";
import { renderCards } from "./renderCard.js";

// Храним последние отфильтрованные карточки
let lastFilteredCards = [];

export default function quantityProduct(){

    // initCardsInStorage();

    const cards = getCardsFromStorage();
    // Находим все контейнеры .custom-checkbox
    const checkboxContainers = document.querySelectorAll('.custom-checkbox');
    
    checkboxContainers.forEach(container => {
        // Находим чекбокс внутри контейнера
        const checkbox = container.querySelector('.custom-checkbox__field');
        const categoryValue = checkbox.value;
        // Считаем количество
        let quantity = 0;
        cards.forEach(card => {
            if (card.type && card.type.includes(categoryValue) ) {
                quantity++;
            }
        });
        
        // Находим элемент для отображения количества
        const countElement = container.querySelector('.custom-checkbox__count');
        if (countElement) {
            countElement.textContent = quantity;
        }
    });
}


function Filter(checkboxes, radios) {  //функция фильтрации

    let cards = getCardsFromStorage();
   
    // Фильтр по категориям
    const selected = [];
    checkboxes.forEach(cb => { 
        if (cb.checked) selected.push(cb.value); 
    });

    if (selected.length) {
        cards = cards.filter(card => 
            card.type && card.type.some(t => selected.includes(t))
        );
    }

    // Фильтр по наличию 
    const status = document.querySelector('input[name="status"]:checked');
    if (status && status.value === 'instock') {
        cards = cards.filter(card => {
            const a = card.availability;
            return a.moscow > 0 || a.orenburg > 0 || a.saintPetersburg > 0;
        });
    }

    lastFilteredCards = [...cards];

    renderCards(cards);
}

export function getFilteredCards() {
    return lastFilteredCards;
}


export function  filtersProduct(){
    
    // Элементы фильтров
    const checkboxes = document.querySelectorAll('.custom-checkbox__field');
    const radios = document.querySelectorAll('input[name="status"]');

    // Вешаем обработчики
    checkboxes.forEach(cb => cb.addEventListener('change', () => Filter(checkboxes, radios)));
    radios.forEach(r => r.addEventListener('change', () => Filter(checkboxes, radios)));
    
    // Вызываем один раз при загрузке
    Filter(checkboxes, radios);
}


