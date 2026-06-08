export function renderCardsBasketHTML(card){
    return  `
    <div class="basket__img">
      <img src=${card.image} alt="Фотография товара" height="60" width="60">
    </div>
    <span class="basket__name">${card.name}</span>
    <span class="basket__price">${card.price.new} руб</span>
    <button class="basket__item-close" type="button">
      <svg class="main-menu__icon" width="24" height="24" aria-hidden="true">
        <use xlink:href="images/sprite.svg#icon-close"></use>
      </svg>
    </button>   
  `;
 }