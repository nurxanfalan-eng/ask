// ===== STATE =====
const state = {
    yesClicked: false,
    noClickCount: 0,
    selectedDate: null,
    selectedTime: null,
    selectedFood: null,
    currentMonth: new Date().getMonth(),
    currentYear: new Date().getFullYear()
};

// Food display names
const foodNames = {
    pizza: '🍕 Pizza',
    doner: '🌯 Dönər',
    burger: '🍔 Burger',
    cay: '🍵 Çay',
    kofe: '☕ Kofe',
    sirniyyat: '🍰 Şirniyyat'
};

const timeNames = {
    sabah: '🌅 Sabah (09:00 - 12:00)',
    gunorta: '☀️ Günorta (12:00 - 15:00)',
    axsam: '🌆 Axşam (18:00 - 21:00)',
    gece: '🌙 Gecə (21:00 - 00:00)'
};

const months = ['Yanvar','Fevral','Mart','Aprel','May','İyun','İyul','Avqust','Sentyabr','Oktyabr','Noyabr','Dekabr'];
const weekdays = ['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'];

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    renderCalendar();
});

// ===== FLOATING HEARTS =====
function createFloatingHearts() {
    const container = document.getElementById('heartsBg');
    const hearts = ['💕','💖','💗','💝','🌹','✨','💫','💞','❤️','🌸'];
    for (let i = 0; i < 18; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (0.9 + Math.random() * 1.6) + 'rem';
        heart.style.animationDuration = (6 + Math.random() * 10) + 's';
        heart.style.animationDelay = (-Math.random() * 12) + 's';
        heart.style.opacity = 0.3 + Math.random() * 0.4;
        container.appendChild(heart);
    }
}

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active', 'entering');
    });

    // Show target page
    setTimeout(() => {
        const page = document.getElementById(pageId);
        page.classList.add('active', 'entering');
        setTimeout(() => page.classList.remove('entering'), 600);
    }, 50);
}

// ===== STEP 1: BUTTON LOGIC =====
/*
 Logic:
 - Initially: Evet | Hayır
 - Click Hayır: Hayır becomes Evet (now two "something" buttons, but labels are: Evet | Evet  wait no...)
 
 Re-reading requirements:
 - Start: "Evet" | "Hayır"
 - Click Hayır → Hayır becomes "Evet" (now both buttons show Evet) ... wait: 
   "hayıra basdıqda hayır evet olsun" → the Hayır button's text becomes "Evet" (labeled "Evet")
   Actually re-reading: hayıra basdıqda hayır evet olsun → Hayır button label changes to "Evet"
   evetde hayır olsun → Evet button label changes to "Hayır"
   So after click Hayır: 
     - the Hayır btn → becomes labeled "Evet" 
     - the Evet btn → becomes labeled "Hayır"
   They SWAP!
   
   Then: "hayır olan evet-e basdıqda hər iksi evet olsun"
   After swap: original Evet btn is now labeled "Hayır"
   When user clicks THAT btn (which is now labeled Hayır but was the Evet btn) → both become "Evet"
   
   "istənilən birinə basdıqda bir səhifəyə keçsin" → when both are Evet, clicking either goes to page 2
*/

let swapped = false;
let bothYes = false;

function handleYes() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');

    if (bothYes) {
        // Both are Evet → go to next page
        goToPage2();
        return;
    }

    if (!swapped) {
        // Original evet clicked before swap → it's the real YES
        goToPage2();
    } else {
        // After swap: original yesBtn is now labeled "Hayır"
        // Clicking it (hayır olan evet) → both become evet
        makeBothYes();
    }
}

function handleNo() {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');

    if (bothYes) {
        // Both are Evet → go to next page
        goToPage2();
        return;
    }

    if (!swapped) {
        // Original Hayır clicked → SWAP labels
        swapped = true;
        yesBtn.textContent = 'Hayır 🙈';
        noBtn.textContent = 'Evet 💕';
        yesBtn.classList.remove('btn-yes');
        yesBtn.classList.add('btn-no');
        noBtn.classList.remove('btn-no');
        noBtn.classList.add('btn-yes');

        // Shake effect
        noBtn.style.animation = 'wiggle 0.5s ease';
        setTimeout(() => { noBtn.style.animation = ''; }, 500);
    } else {
        // noBtn is now labeled "Evet" after swap, clicking it goes to page 2
        goToPage2();
    }
}

function makeBothYes() {
    bothYes = true;
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');

    yesBtn.textContent = 'Evet 💕';
    noBtn.textContent = 'Evet 💕';
    yesBtn.className = 'btn btn-yes btn-both-yes';
    noBtn.className = 'btn btn-yes btn-both-yes';

    // Change onclick for both to go to page 2
    yesBtn.onclick = () => goToPage2();
    noBtn.onclick = () => goToPage2();

    // Celebration effect
    launchConfetti();
    setTimeout(() => {
        document.getElementById('confettiCanvas').style.display = 'none';
    }, 2500);
}

function goToPage2() {
    launchConfetti();
    setTimeout(() => {
        showPage('page2');
        document.getElementById('confettiCanvas').style.display = 'none';
    }, 600);
}

// ===== STEP 2: CALENDAR =====
function renderCalendar() {
    const { currentMonth, currentYear } = state;
    document.getElementById('calMonthYear').textContent = `${months[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const container = document.getElementById('calDays');
    container.innerHTML = '';

    // Empty cells before first day (week starts Monday)
    let startOffset = (firstDay === 0) ? 6 : firstDay - 1;
    for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement('div');
        empty.className = 'cal-day empty';
        container.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'cal-day';
        dayEl.textContent = d;

        const thisDate = new Date(currentYear, currentMonth, d);
        if (thisDate < today) {
            dayEl.classList.add('past');
        } else {
            if (thisDate.getTime() === today.getTime()) {
                dayEl.classList.add('today');
            }
            if (
                state.selectedDate &&
                state.selectedDate.getDate() === d &&
                state.selectedDate.getMonth() === currentMonth &&
                state.selectedDate.getFullYear() === currentYear
            ) {
                dayEl.classList.add('selected');
            }
            dayEl.onclick = () => selectDate(d, dayEl);
        }
        container.appendChild(dayEl);
    }
}

function selectDate(day, el) {
    // Remove previous selection
    document.querySelectorAll('.cal-day.selected').forEach(d => d.classList.remove('selected'));
    el.classList.add('selected');

    state.selectedDate = new Date(state.currentYear, state.currentMonth, day);

    const displayEl = document.getElementById('selectedDateDisplay');
    displayEl.innerHTML = `<span>📅 ${weekdays[state.selectedDate.getDay()]}, ${day} ${months[state.currentMonth]} ${state.currentYear}</span>`;
    displayEl.classList.add('has-date');
}

function prevMonth() {
    if (state.currentMonth === 0) {
        state.currentMonth = 11;
        state.currentYear--;
    } else {
        state.currentMonth--;
    }
    renderCalendar();
}

function nextMonth() {
    if (state.currentMonth === 11) {
        state.currentMonth = 0;
        state.currentYear++;
    } else {
        state.currentMonth++;
    }
    renderCalendar();
}

function selectTime(timeKey, el) {
    document.querySelectorAll('.time-option').forEach(t => t.classList.remove('selected'));
    el.classList.add('selected');
    state.selectedTime = timeKey;
}

function goToPage3() {
    if (!state.selectedDate) {
        shakeElement(document.querySelector('.calendar-container'));
        showToast('Zəhmət olmasa tarix seçin! 📅');
        return;
    }
    if (!state.selectedTime) {
        shakeElement(document.querySelector('.time-options'));
        showToast('Zəhmət olmasa vaxt seçin! ⏰');
        return;
    }
    showPage('page3');
}

// ===== STEP 3: FOOD SELECTION =====
function selectFood(foodKey, el) {
    document.querySelectorAll('.food-card').forEach(f => f.classList.remove('selected'));
    el.classList.add('selected');
    state.selectedFood = foodKey;

    // Wiggle animation
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'wiggle 0.4s ease';
    setTimeout(() => { el.style.animation = ''; }, 400);
}

function goToPage4() {
    if (!state.selectedFood) {
        showToast('Zəhmət olmasa bir şey seçin! 🍽️');
        return;
    }

    // Populate postcard
    const d = state.selectedDate;
    const dateStr = `${weekdays[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
    document.getElementById('pc-date').textContent = dateStr;
    document.getElementById('pc-time').textContent = timeNames[state.selectedTime] || state.selectedTime;
    document.getElementById('pc-food').textContent = foodNames[state.selectedFood] || state.selectedFood;

    showPage('page4');
}

// ===== STEP 4: WHATSAPP SHARE =====
function sendToWhatsApp() {
    const postcard = document.getElementById('postcard');

    showToast('Açıqca hazırlanır... 📸');

    html2canvas(postcard, {
        backgroundColor: null,
        scale: 2,
        useCORS: true,
        logging: false
    }).then(canvas => {
        canvas.toBlob(blob => {
            // Try Web Share API first (mobile)
            if (navigator.canShare && navigator.canShare({ files: [new File([blob], 'aciqca.png', { type: 'image/png' })] })) {
                const file = new File([blob], 'sevgi-aciqcasi.png', { type: 'image/png' });
                navigator.share({
                    files: [file],
                    title: 'Sevgi Açıqcası 💌',
                    text: 'Sənin üçün açıqcam var! 💕'
                }).catch(() => fallbackWhatsApp());
            } else {
                fallbackWhatsApp(canvas);
            }
        }, 'image/png');
    }).catch(() => {
        fallbackWhatsApp();
    });
}

function fallbackWhatsApp(canvas) {
    const d = state.selectedDate;
    const dateStr = d ? `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}` : '-';
    const timeStr = state.selectedTime ? timeNames[state.selectedTime] : '-';
    const foodStr = state.selectedFood ? foodNames[state.selectedFood] : '-';

    const message = `💌 *Sevgi Açıqcası* 💌\n\n` +
        `💕💕💕💕💕💕💕💕\n\n` +
        `📅 *Tarix:* ${dateStr}\n` +
        `⏰ *Vaxt:* ${timeStr}\n` +
        `🍽️ *Plan:* ${foodStr}\n\n` +
        `💌 _Seni çox istəyirəm..._\n` +
        `_Bu anı əbədi yadda saxlayacağam_ 💕\n\n` +
        `💕💕💕💕💕💕💕💕`;

    const encoded = encodeURIComponent(message);
    const phone = '994503999134';
    const url = `https://wa.me/${phone}?text=${encoded}`;

    // Also download the image if canvas is available
    if (canvas) {
        const link = document.createElement('a');
        link.download = 'sevgi-aciqcasi.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        setTimeout(() => { window.open(url, '_blank'); }, 800);
        showToast('Açıqca endirildi! WhatsApp açılır... 💕');
    } else {
        window.open(url, '_blank');
        showToast('WhatsApp açılır... 💕');
    }
}

// ===== UTILS =====
function shakeElement(el) {
    if (!el) return;
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'wiggle 0.5s ease';
    setTimeout(() => { el.style.animation = ''; }, 500);
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: linear-gradient(135deg, rgba(255,64,129,0.95), rgba(194,24,91,0.95));
        color: white;
        padding: 12px 28px;
        border-radius: 50px;
        font-size: 0.9rem;
        font-weight: 500;
        z-index: 9999;
        backdrop-filter: blur(10px);
        box-shadow: 0 8px 30px rgba(194,24,91,0.4);
        transition: all 0.3s ease;
        font-family: 'Poppins', sans-serif;
        white-space: nowrap;
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
    }, 10);

    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// ===== CONFETTI =====
function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    canvas.style.display = 'block';
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#ff4081', '#e91e8c', '#f48fb1', '#fff', '#ffca28', '#ce93d8', '#ff6b9d'];
    const emojis = ['💕', '💖', '🌹', '✨', '💫'];

    for (let i = 0; i < 80; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: 4 + Math.random() * 8,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: 2 + Math.random() * 4,
            angle: Math.random() * 360,
            spin: (Math.random() - 0.5) * 8,
            isEmoji: Math.random() > 0.7,
            emoji: emojis[Math.floor(Math.random() * emojis.length)]
        });
    }

    let frame = 0;
    const maxFrames = 120;

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(p => {
            p.y += p.speed;
            p.angle += p.spin;
            p.x += Math.sin(p.angle * Math.PI / 180) * 1.5;

            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle * Math.PI / 180);

            if (p.isEmoji) {
                ctx.font = `${p.r * 2.5}px serif`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(p.emoji, 0, 0);
            } else {
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.5);
            }
            ctx.restore();
        });

        frame++;
        if (frame < maxFrames) {
            requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            canvas.style.display = 'none';
        }
    }

    draw();
}

// ===== WINDOW RESIZE =====
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    if (canvas.style.display !== 'none') {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
