
// ======================================
// ЛІЧИЛЬНИКИ ТОВАРІВ
// ======================================

// Відстежуємо кліки на сторінці
window.addEventListener('click', function(event) {

    // Знаходимо батьківську картку товару
    const card = event.target.closest('.product');

    // Якщо клік був поза карткою
    if (!card) return;

    // Отримуємо лічильник товару
    const quantityElement = card.querySelector('.quantity');

    // Отримуємо поточну кількість
    let quantity = Number(quantityElement.textContent);

    // Перевіряємо натискання кнопки "+"
    if (event.target.classList.contains('plus')) {

        quantity++;

        quantityElement.textContent = quantity;
    }

    // Перевіряємо натискання кнопки "-"
    if (event.target.classList.contains('minus')) {

        if (quantity > 0) {
            quantity--;

            quantityElement.textContent = quantity;
        }
    }

});


// ======================================
// НАПОВНЕННЯ КОШИКА ТОВАРІВ
// ======================================

window.addEventListener('click', function(event) {

    // Перевіряємо, чи натиснуто кнопку "У кошик"
    if (event.target.hasAttribute('data-cart')) {

        // Знаходимо картку товару
        const card = event.target.closest('.product');

        // Створюємо об'єкт з інформацією про товар
        const productInfo = {

            img: card.querySelector('img').src,

            name: card.dataset.name,

            price: Number(card.dataset.price),

            quantity: Number(
                card.querySelector('.quantity').textContent
            )

        };

        // Перевіряємо створений об'єкт
        console.log(productInfo);

        // Перевіряємо кількість товару
        if (productInfo.quantity <= 0) {

            alert('Спочатку виберіть кількість товару!');

            return;
        }

        // Створюємо HTML-шаблон товару для кошика
        const cartItemHTML = `

            <div class="cart-item">

                <img
                    src="${productInfo.img}"
                    alt="${productInfo.name}">

                <div>

                    <h4>${productInfo.name}</h4>

                    <p>
                        Кількість: ${productInfo.quantity}
                    </p>

                    <p>
                        Ціна: ${productInfo.price} грн
                    </p>

                    <p>
                        Сума:
                        <span class="item-sum">
                            ${productInfo.price * productInfo.quantity}
                        </span>
                        грн
                    </p>

                </div>

            </div>

        `;

        // Знаходимо блок кошика
        const cartItems = document.getElementById('cart-items');

        // Видаляємо повідомлення про порожній кошик
        if (!cartItems.querySelector('.cart-item')) {

            cartItems.innerHTML = '';

        }

        // Додаємо товар до кошика
        cartItems.insertAdjacentHTML(
            'beforeend',
            cartItemHTML
        );

        // Оновлюємо загальну вартість
        updateTotal();

        // Обнуляємо лічильник після додавання
        card.querySelector('.quantity').textContent = 0;

    }

});


// ======================================
// ПІДРАХУНОК ЗАГАЛЬНОЇ ВАРТОСТІ
// ======================================

function updateTotal() {

    // Знаходимо всі товари в кошику
    const items = document.querySelectorAll('.cart-item');

    // Початкова сума
    let total = 0;

    // Перебираємо всі товари
    items.forEach(function(item) {

        const sum = Number(
            item.querySelector('.item-sum').textContent
        );

        total += sum;

    });

    // Відображаємо загальну вартість
    document.getElementById('total').textContent = total;

}
