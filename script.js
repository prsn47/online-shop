// ======================================
// ЛІЧИЛЬНИКИ ТОВАРІВ
// ======================================

window.addEventListener('click', function(event) {

    // Знаходимо батьківську картку товару
    const card = event.target.closest('.product');

    if (!card) return;

    // Отримуємо лічильник
    const quantityElement = card.querySelector('.quantity');

    let quantity = Number(quantityElement.textContent);

    // Збільшення кількості
    if (event.target.classList.contains('plus')) {

        quantity++;

        quantityElement.textContent = quantity;
    }

    // Зменшення кількості
    if (event.target.classList.contains('minus')) {

        if (quantity > 0) {

            quantity--;

            quantityElement.textContent = quantity;
        }
    }

});


// ======================================
// ДОДАВАННЯ ТОВАРІВ У КОШИК
// ======================================

window.addEventListener('click', function(event) {

    // Перевіряємо натискання кнопки "У кошик"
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

        // Перевіряємо кількість
        if (productInfo.quantity <= 0) {

            alert('Спочатку виберіть кількість товару!');

            return;
        }

        // Перевіряємо об'єкт у консолі
        console.log(productInfo);

        // Створюємо HTML-шаблон товару
        const cartItemHTML = `

            <div class="cart-item"
                 data-price="${productInfo.price}"
                 data-quantity="${productInfo.quantity}">

                <img
                    src="${productInfo.img}"
                    alt="${productInfo.name}">

                <div class="cart-info">

                    <h4>${productInfo.name}</h4>

                    <p>
                        Ціна: ${productInfo.price} грн
                    </p>

                    <div class="cart-counter">

                        <button
                            type="button"
                            class="cart-minus">-</button>

                        <span class="cart-quantity">
                            ${productInfo.quantity}
                        </span>

                        <button
                            type="button"
                            class="cart-plus">+</button>

                    </div>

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

        // Видаляємо повідомлення "Кошик порожній"
        if (!cartItems.querySelector('.cart-item')) {

            cartItems.innerHTML = '';
        }

        // Додаємо товар до кошика
        cartItems.insertAdjacentHTML(
            'beforeend',
            cartItemHTML
        );

        // Обнуляємо лічильник картки
        card.querySelector('.quantity').textContent = 0;

        // Оновлюємо загальну вартість
        updateTotal();
    }

});


// ======================================
// ЗМІНА КІЛЬКОСТІ ТОВАРІВ У КОШИКУ
// ======================================

window.addEventListener('click', function(event) {

    // Знаходимо картку товару в кошику
    const cartItem = event.target.closest('.cart-item');

    // Перевіряємо, чи клік був у межах кошика
    if (!cartItem) return;

    // Отримуємо поточну кількість
    let quantity = Number(cartItem.dataset.quantity);

    // Отримуємо ціну товару
    const price = Number(cartItem.dataset.price);

    // Збільшення кількості
    if (event.target.classList.contains('cart-plus')) {

        quantity++;
    }

    // Зменшення кількості
    if (event.target.classList.contains('cart-minus')) {

        quantity--;

        // Якщо кількість менше або дорівнює нулю
        // Видаляємо товар із кошика
        if (quantity <= 0) {

            cartItem.remove();

            // Перевіряємо, чи кошик порожній
            checkEmptyCart();

            // Перераховуємо загальну вартість
            updateTotal();

            return;
        }
    }

    // Оновлюємо кількість товару
    cartItem.dataset.quantity = quantity;

    cartItem.querySelector('.cart-quantity').textContent = quantity;

    // Оновлюємо суму конкретного товару
    cartItem.querySelector('.item-sum').textContent =
        price * quantity;

    // Перераховуємо загальну вартість
    updateTotal();

});


// ======================================
// ПЕРЕВІРКА ПОРОЖНЬОГО КОШИКА
// ======================================

function checkEmptyCart() {

    const cartItems = document.getElementById('cart-items');

    // Якщо товарів немає
    if (cartItems.querySelectorAll('.cart-item').length === 0) {

        cartItems.innerHTML = '<p>Кошик порожній</p>';
    }
}


// ======================================
// ПІДРАХУНОК ЗАГАЛЬНОЇ ВАРТОСТІ
// ======================================

function updateTotal() {

    // Отримуємо всі товари в кошику
    const items = document.querySelectorAll('.cart-item');

    let total = 0;

    // Перебираємо товари
    items.forEach(function(item) {

        const sum = Number(
            item.querySelector('.item-sum').textContent
        );

        total += sum;
    });

    // Відображаємо загальну суму
    document.getElementById('total').textContent = total;
}