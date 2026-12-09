(function() {
    const adContainer = document.getElementById('ad-container');
    if (!adContainer) return;

    // 1. Добавляем стили для рекламного окна прямо из этого модуля
    const style = document.createElement('style');
    style.textContent = `
        .promo-banner-box {
            background: rgba(0, 0, 0, 0.75);
            border: 2px dashed #ffde59;
            border-radius: 10px;
            padding: 12px;
            margin-bottom: 20px;
            text-align: center;
            position: relative;
            box-shadow: 0 0 12px rgba(255, 222, 89, 0.4);
        }
        .promo-label {
            position: absolute;
            top: -9px;
            right: 12px;
            background: #ffde59;
            color: #000;
            font-size: 10px;
            font-weight: bold;
            padding: 1px 6px;
            border-radius: 3px;
            text-transform: uppercase;
        }
        .promo-content {
            min-height: 90px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-size: 14px;
        }
    `;
    document.head.appendChild(style);

    // 2. Создаем разметку рекламного окна (с пометкой "Реклама" по закону о маркировке)
    adContainer.innerHTML = `
        <div class="promo-banner-box">
            <span class="promo-label">Реклама</span>
            <div id="ad-slot-inner" class="promo-content">
                <!-- Сюда загрузится баннер -->
                <a href="https://example.com" target="_blank" style="color: #00f260; text-decoration: none; font-weight: bold;">
                    ★ ЗДЕСЬ МОЖЕТ БЫТЬ ВАШ РЕКЛАМНЫЙ БАННЕР (728x90) ★
                </a>
            </div>
        </div>
    `;

    // 3. ИНСТРУКЦИЯ ДЛЯ ВСТАВКИ КОДА РЕКЛАМНОЙ СЕТИ (РСЯ / AdSense):
    // Если рекламная сеть дает JS-скрипт, раскомментируйте код ниже и вставьте свои данные:
    /*
    const adSlot = document.getElementById('ad-slot-inner');
    adSlot.innerHTML = ''; // Очищаем заглушку
    const adScript = document.createElement('script');
    adScript.src = 'https://ссылка-на-скрипт-рекламной-сети.js';
    adScript.async = true;
    adSlot.appendChild(adScript);
    */
})();
