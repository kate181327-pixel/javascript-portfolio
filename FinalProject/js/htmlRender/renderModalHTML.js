export function renderModalHTML(type, title, text){
    return`
     <div class="modal__content">
        <button class="modal__close" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24">
                <use xlink:href="images/sprite.svg#icon-close"></use>
            </svg>
        </button>
        <div class="modal__icon">${type === 'success' ? '✅' : '❌'}</div>
        <h3 class="modal__title">${title}</h3>
        <p class="modal__text">${text}</p>
    </div>
    `;
}