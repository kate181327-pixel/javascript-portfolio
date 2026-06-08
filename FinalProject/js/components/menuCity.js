export default function menuCity(){
    const cityBtn = document.querySelector(".location__city");
    const cityNameSpan = document.querySelector(".location__city-name");
    const cityOptions = document.querySelectorAll(".location__sublink");

    

    //При клике на кнопку - переключаем класс
    cityBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        cityBtn.classList.toggle("location__city--active")
    });

    // При выборе города
    cityOptions.forEach(option => {
        option.addEventListener('click', function(event) {
            event.stopPropagation();
                        
            cityNameSpan.textContent = this.textContent    
            // Закрываем меню (убираем класс)
            cityBtn.classList.remove("location__city--active");
        })
    })
    
    // Закрытие при клике вне меню
    document.addEventListener('click', function () {
        cityBtn.classList.remove("location__city--active")
    });
}