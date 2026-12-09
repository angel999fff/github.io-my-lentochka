// === 1. CANVAS: ПАДАЮЩИЕ СНЕЖИНКИ И ЁЛОЧКА ===
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let width, height;
function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Снежинки
const snowflakes = Array.from({ length: 85 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 3.5 + 1.5,
    speedY: Math.random() * 1.5 + 0.6,
    speedX: Math.random() * 0.8 - 0.4
}));

// Функция отрисовки стилизованной ёлочки в правом нижнем углу
function drawChristmasTree(time) {
    const baseX = width - 110;
    const baseY = height - 20;

    if (width < 450) return; // На совсем узких экранах прячем, чтобы не мешала

    // Ствол
    ctx.fillStyle = '#5c3317';
    ctx.fillRect(baseX - 12, baseY - 25, 24, 25);

    // Ярусы ёлки
    const tiers = [
        { y: baseY - 25, w: 120, h: 75 },
        { y: baseY - 75, w: 95, h: 65 },
        { y: baseY - 120, w: 65, h: 55 }
    ];

    tiers.forEach(t => {
        ctx.beginPath();
        ctx.moveTo(baseX, t.y - t.h);
        ctx.lineTo(baseX - t.w / 2, t.y);
        ctx.lineTo(baseX + t.w / 2, t.y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(0, 180, 90, 0.85)';
        ctx.fill();
        ctx.strokeStyle = '#00ff87';
        ctx.lineWidth = 1.5;
        ctx.stroke();
    });

    // Звезда на макушке
    ctx.fillStyle = '#ffe600';
    ctx.beginPath();
    ctx.arc(baseX, baseY - 180, 8, 0, Math.PI * 2);
    ctx.fill();

    // Мигающие огоньки гирлянды
    const lights = [
        { x: baseX - 20, y: baseY - 40, c: '#ff007f' },
        { x: baseX + 25, y: baseY - 45, c: '#00d2ff' },
        { x: baseX - 15, y: baseY - 90, c: '#ff7b00' },
        { x: baseX + 15, y: baseY - 95, c: '#ffe600' },
        { x: baseX, y: baseY - 135, c: '#ff007f' }
    ];

    lights.forEach((l, idx) => {
        const pulse = Math.sin(time * 0.005 + idx) * 2 + 5;
        ctx.beginPath();
        ctx.arc(l.x, l.y, pulse, 0, Math.PI * 2);
        ctx.fillStyle = l.c;
        ctx.fill();
    });
}

function animateBg(time) {
    ctx.clearRect(0, 0, width, height);

    // Рисуем ёлку
    drawChristmasTree(time);

    // Рисуем снег
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    snowflakes.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        s.y += s.speedY;
        s.x += s.speedX;

        if (s.y > height) {
            s.y = -5;
            s.x = Math.random() * width;
        }
    });

    requestAnimationFrame(animateBg);
}
requestAnimationFrame(animateBg);


// === 2. ЛОГИКА ЛЕНТЫ ЗНАКОМСТВ И УДАЛЕНИЯ В 1 КЛИК ===
const messagesList = document.getElementById('messagesList');
const chatForm = document.getElementById('chatForm');

// Стартовые демо-сообщения в стиле 2000-х
const defaultMessages = [
    { id: 1, name: 'Кис@', phone: '+7 903 123-45-67', text: 'Скучаю... Симпатичный парень, напиши SMS! ;)', isMine: false },
    { id: 2, name: 'Бродяга_77', phone: '+7 916 987-65-43', text: 'Познакомлюсь с девчонкой для прогулок под снегом!', isMine: false }
];

// Загружаем из localStorage или берем стартовые
let messages = JSON.parse(localStorage.getItem('sms_dating_2000')) || defaultMessages;

function saveAndRender() {
    localStorage.setItem('sms_dating_2000', JSON.stringify(messages));
    renderMessages();
}

function renderMessages() {
    messagesList.innerHTML = '';
    messages.forEach(msg => {
        const item = document.createElement('div');
        item.className = 'msg-item';

        // Защита от XSS-инъекций при выводе текста
        const topDiv = document.createElement('div');
        topDiv.className = 'msg-top';

        const nickSpan = document.createElement('span');
        nickSpan.className = 'msg-nick';
        nickSpan.textContent = msg.name;

        const phoneSpan = document.createElement('span');
        phoneSpan.className = 'msg-phone';
        phoneSpan.textContent = '📞 ' + msg.phone;

        topDiv.append(nickSpan, phoneSpan);

        const textDiv = document.createElement('div');
        textDiv.className = 'msg-text';
        textDiv.textContent = msg.text;

        item.append(topDiv, textDiv);

        // Кнопка удаления в 1 клик (отображается для добавленных пользователем номеров)
        if (msg.isMine) {
            const delBtn = document.createElement('button');
            delBtn.className = 'btn-delete';
            delBtn.textContent = '✖ Убрать мой номер (1 клик)';
            delBtn.onclick = () => {
                messages = messages.filter(m => m.id !== msg.id);
                saveAndRender();
            };
            item.appendChild(delBtn);
        }

        messagesList.appendChild(item);
    });
    messagesList.scrollTop = messagesList.scrollHeight;
}

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('userName').value.trim();
    const phone = document.getElementById('userPhone').value.trim();
    const text = document.getElementById('userMessage').value.trim();

    if (!name || !phone || !text) return;

    const newMsg = {
        id: Date.now(),
        name,
        phone,
        text,
        isMine: true // Помечаем, что номер принадлежит текущему пользователю
    };

    messages.push(newMsg);
    saveAndRender();

    // Очищаем поля ввода, оставляя галочки согласия
    document.getElementById('userMessage').value = '';
});

renderMessages();


// === 3. МОДАЛЬНОЕ ОКНО ОФЕРТЫ ===
const modal = document.getElementById('legalModal');
const openModalBtn = document.getElementById('openModal');
const closeModalBtn = document.getElementById('closeModal');

openModalBtn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.style.display = 'flex';
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});
