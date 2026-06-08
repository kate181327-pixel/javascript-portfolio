    export default function  accordionQuestions() {
    const accordionBtns = document.querySelectorAll('.accordion__btn ');

    accordionBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();

            const isActive = this.classList.contains('accordion__btn--active');
            // Закрываем все
            accordionBtns.forEach(otherBtn => {
                otherBtn.classList.remove('accordion__btn--active');
            });
            
            // Если был закрыт - открываем
            if (!isActive) {
                this.classList.add('accordion__btn--active');
            }
        
        });

    })
}