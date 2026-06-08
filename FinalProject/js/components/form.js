import { renderModalHTML }  from "../htmlRender/renderModalHTML.js";

export default function formValidation() {
    const form = document.querySelector('.questions__form');
    if (!form) return;

    // Функция создания и показа модального окна
    function showModal(type, title, text) {
        // Удаляем старое окно, если есть
        const oldModal = document.querySelector('.dynamic-modal');
        if (oldModal) oldModal.remove();
        
        // Создаём новое окно
        const modal = document.createElement('div');
        modal.className = 'modal dynamic-modal';
        modal.innerHTML = renderModalHTML(type, title, text);
        
        document.body.appendChild(modal);
        
        // Добавляем обработчик закрытия
        const closeBtn = modal.querySelector('.modal__close');
        closeBtn.addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.remove();
        });
        
        // Показываем окно
        modal.classList.add('modal--active');
        
    }

    ////Валидация/////
    const validator = new JustValidate('.questions__form', {
    
    });

    validator.addField('#name', [
        {
            rule: 'required',
            errorMessage: ' Введите имя',
        },
        {
            rule: 'minLength',
            value: 3,
            errorMessage: ' Имя должно содержать минимум 3 символа',
        },
        {
            rule: 'maxLength',
            value: 20,
            errorMessage: ' Имя не должно превышать 20 символов',
        },
    ]);
    validator.addField('#email', [
        {
            rule: 'required',
            errorMessage: 'Введите ваш email',
        },
        {
            rule: 'email',
            errorMessage: 'Введите корректный email (например, name@domain.ru)',
        },
    ]);
    validator.addField('#agree', [
        {
            rule: 'required',
            errorMessage: 'Подтвердите согласие на обработку персональных данных',
        },
    ]);

    validator.onSuccess(async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: document.getElementById('name')?.value || '',
                    email: document.getElementById('email')?.value || '',
                    agree: document.getElementById('agree')?.checked || false
                })
            });

            if (response.ok) {
                showModal('success', 'Благодарим за обращение!', 'Мы получили вашу заявку и свяжемся с вами в ближайшее время');
                form.reset();
            } else {
                showModal('error', 'Не удалось отправить обращение', 'Что-то пошло не так, попробуйте отправить форму еще раз. Если ошибка повторится - свяжитесь со службой поддержки.');
            }
        } catch (error) {
            showModal('error', 'Не удалось отправить обращение', 'Что-то пошло не так, попробуйте отправить форму еще раз. Если ошибка повторится - свяжитесь со службой поддержки.');
        } 
    });
}




    

    

     
