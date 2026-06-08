import { renderCards} from "./renderCard.js"
import { getFilteredCards}  from "./productFilter.js";


let currentCards = []; // храним текущие карточки

function applySort(){

    currentCards = getFilteredCards();// Получаем отфильтрованные карточки
    
    const selectElement = document.querySelector('.catalog__sort-select');

    const sortValue = selectElement.value;

    switch (sortValue) {
        case 'price-min':
            currentCards.sort((a, b) => a.price.new - b.price.new);
            break;
        case 'price-max':
            currentCards.sort((a, b) => b.price.new - a.price.new);
            break;
        case 'rating-max':
            currentCards.sort((a, b) => b.rating - a.rating);
            break;
        default:
            return;
    }

    renderCards(currentCards);
    
}
export function sortCards() {
    const selectElement = document.querySelector('.catalog__sort-select');
   
    // Вешаем обработчик на изменение выбора (по клику на пункты)
    selectElement.addEventListener('change', applySort);

    if (currentCards.length > 0) {
        renderCards(currentCards);
    }

}