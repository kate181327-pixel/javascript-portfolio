import { getCardsFromStorage }  from "./storage.js";
import { createCardHTML }  from "../htmlRender/createCardHTML.js";


//Функция отрисовки любых карточек (принимает массив)
export function renderCards(cards) {

    const cardsListBody = document.getElementById("catalog__list");
    // const cards = getCardsFromStorage();
     cardsListBody.innerHTML = "";

     cards.forEach((card) => {
        const li = document.createElement("li");
        li.classList.add("catalog__item");
        li.innerHTML = createCardHTML(card);
        cardsListBody.append(li);
      });
}

// Функция для начальной отрисовки
 export default function mainRenderCard(){
    const cards = getCardsFromStorage();
        if (cards && cards.length > 0) {
            renderCards(cards);
        }
 }

