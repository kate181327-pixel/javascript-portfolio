import { getCardsFromStorage }  from "./storage.js";
import { renderCardsBasketHTML }  from "../htmlRender/renderCardsBasketHTML.js";

let countBasket = 0;

export function basketBtn(){
    const basketBtn = document.querySelector('.header__user-btn');   
    basketCounter("update");

    basketBtn.addEventListener('click', function (e) {
        e.stopPropagation();

        const basketList = document.querySelector('.header__basket');
        basketList.classList.toggle("basket--active");
    });
}

/////функция для счетчика
function basketCounter(Value) {
    const basketHeader = document.querySelector('.header__user-count');

switch (Value) {
        case 'add':
                countBasket++;
                basketHeader.textContent = countBasket;
            break;
        case 'del':
                countBasket--;
                basketHeader.textContent = countBasket;
            break; 
        case 'update':
                basketHeader.textContent = countBasket;
            break;
        default:
            return;
    }
}


export function cardBasketBtn(){

    document.addEventListener('click', function (e) {
        const button = e.target.closest('.btn--icon');

        if (button && button.textContent.includes('В корзину')) {
            e.preventDefault();
            e.stopPropagation();      
            const productId = parseInt(button.dataset.id);

            basketCounter("add");

            const cards = getCardsFromStorage();
            const foundCard = cards.find(card => card.id === productId);

            if (foundCard) {
                renderCardsBasket(foundCard);

                const basketList = document.querySelector('.basket__empty-block');
                if(basketList){
                    // basketList.remove();
                    basketList.style.display = 'none';
                }

            }

        }
    });
}


function renderCardsBasket(card) {

    const basketListBody = document.querySelector(".basket__list");
    const li = document.createElement("li");
    li.classList.add("basket__item");
    li.innerHTML = renderCardsBasketHTML(card);
    basketListBody.append(li);

    const existingLink = document.querySelector('.basket__link.btn');
    if (!existingLink) {
        const checkoutLink = document.createElement('a');
        checkoutLink.classList.add('basket__link', 'btn');
        checkoutLink.href = '#';
        checkoutLink.textContent = 'Перейти к оформлению';

        basketListBody.insertAdjacentElement('afterend', checkoutLink)
    }

}

////функция удаления товара из корзины
export function deleteCardBasket() {

    document.addEventListener('click', function(e){
        // Проверяем, кликнули ли по кнопке удаления или внутри неё
        const deleteButton = e.target.closest('.basket__item-close');

        if (deleteButton) {
            e.preventDefault();
            e.stopPropagation();
            // Находим элемент товара и удаляем его
            const basketItem = deleteButton.closest('.basket__item');
            if (basketItem) {
                basketItem.remove();
                // Уменьшаем счётчик
                basketCounter("del");

                // Проверяем, пуста ли корзина
                const basketList = document.querySelector('.basket__list');
                const emptyBlock = document.querySelector('.basket__empty-block');
                const checkoutLink = document.querySelector('.basket__link.btn');
                
                if (basketList && basketList.children.length === 0) {
                    // Корзина пуста
                    if (emptyBlock) emptyBlock.style.display = 'block';
                    if (checkoutLink) checkoutLink.style.display = 'none';
                }
            }
        }
    })

}



