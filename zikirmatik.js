// DOM elementleri
const counterElement = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const resetBtn = document.getElementById('resetBtn');
const quickBtns = document.querySelectorAll('.quick-btn');
const todayCountElement = document.getElementById('todayCount');
const totalCountElement = document.getElementById('totalCount');
const hapticFeedback = document.getElementById('hapticFeedback');

// LocalStorage'dan veri yükleme
let currentCount = parseInt(localStorage.getItem('zikirCount')) || 0;
let todayCount = parseInt(localStorage.getItem('zikirTodayCount')) || 0;
let totalCount = parseInt(localStorage.getItem('zikirTotalCount')) || 0;
let lastDate = localStorage.getItem('zikirLastDate') || '';

// Bugünün tarihini kontrol et
const today = new Date().toDateString();
if (lastDate !== today) {
    // Yeni gün başladı, bugünkü sayacı sıfırla
    todayCount = 0;
    localStorage.setItem('zikirLastDate', today);
    localStorage.setItem('zikirTodayCount', '0');
}

// Sayacı güncelle
function updateCounter() {
    counterElement.textContent = currentCount;
    todayCountElement.textContent = todayCount;
    totalCountElement.textContent = totalCount;
    
    // Animasyon ekle
    counterElement.classList.add('animate');
    setTimeout(() => {
        counterElement.classList.remove('animate');
    }, 400);
}

// Haptic feedback efekti
function triggerHaptic() {
    hapticFeedback.classList.add('active');
    setTimeout(() => {
        hapticFeedback.classList.remove('active');
    }, 300);
    
    // Mobil cihazlarda titreşim (destekleniyorsa)
    if ('vibrate' in navigator) {
        navigator.vibrate(50);
    }
}

// Zikir ekleme fonksiyonu
function incrementCounter(value = 1) {
    currentCount += value;
    todayCount += value;
    totalCount += value;
    
    // LocalStorage'a kaydet
    localStorage.setItem('zikirCount', currentCount.toString());
    localStorage.setItem('zikirTodayCount', todayCount.toString());
    localStorage.setItem('zikirTotalCount', totalCount.toString());
    
    updateCounter();
    triggerHaptic();
}

// Sıfırlama fonksiyonu
function resetCounter() {
    if (confirm('Sayacı sıfırlamak istediğinize emin misiniz?')) {
        currentCount = 0;
        localStorage.setItem('zikirCount', '0');
        updateCounter();
        triggerHaptic();
    }
}

// Event listener'lar
incrementBtn.addEventListener('click', () => {
    incrementCounter(1);
});

resetBtn.addEventListener('click', resetCounter);

// Hızlı butonlar
quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const value = parseInt(btn.getAttribute('data-value'));
        incrementCounter(value);
    });
});

// Klavye desteği
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        incrementCounter(1);
    } else if (e.code === 'Escape') {
        resetCounter();
    }
});

// Dokunmatik ekranlar için çift tıklama desteği
let tapCount = 0;
let tapTimer;

incrementBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    tapCount++;
    
    if (tapCount === 1) {
        tapTimer = setTimeout(() => {
            incrementCounter(1);
            tapCount = 0;
        }, 300);
    } else if (tapCount === 2) {
        clearTimeout(tapTimer);
        incrementCounter(10);
        tapCount = 0;
    }
});

// İlk yüklemede sayacı göster
updateCounter();

// Sayfa görünürlüğü değiştiğinde bugünkü tarihi kontrol et
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        const currentDate = new Date().toDateString();
        if (lastDate !== currentDate) {
            todayCount = 0;
            lastDate = currentDate;
            localStorage.setItem('zikirLastDate', currentDate);
            localStorage.setItem('zikirTodayCount', '0');
            updateCounter();
        }
    }
});

