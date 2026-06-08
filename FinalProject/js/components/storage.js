// Загрузить карточки из JSON файла
export async function loadCardsFromJSON(){
    const cardsResponse = await fetch("./data/data.json");
    let cards = await cardsResponse.json();
    return cards;
}

// Сохранить карточки в localStorage
export function saveCardsToLocalStorage(cards) {
    
    const cardsString = JSON.stringify(cards);// Превращаем массив в строку 
    
    localStorage.setItem('cards', cardsString);// Сохраняем в localStorage
}

export async function initCardsInStorage(){
    const existingCards = localStorage.getItem('cards');
    
    if (existingCards) {
        console.log('Карточки уже есть');
        return; 
    }
    const cards = await loadCardsFromJSON();
    saveCardsToLocalStorage(cards);
}

//ФУНКЦИЯ ДЛЯ ПОЛУЧЕНИЯ КАРТОЧЕК (используется в renderCard)
export function getCardsFromStorage(){
    const cardsString = localStorage.getItem('cards');
    if (!cardsString) {
        console.log('localStorage ничего нет');
        return [];
    }
    
    const cards = JSON.parse(cardsString);
    return cards;
}