// CHRISTMAS COUNTDOWN TO 24/12
(function initChristmasCountdown() {
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');
    if (!dEl || !hEl || !mEl || !sEl) return;

    function update() {
        const now = new Date();
        let year = now.getFullYear();
        let target = new Date(year, 11, 24, 23, 59, 59);
        if (now > target) target = new Date(year + 1, 11, 24, 23, 59, 59);
        const diff = Math.max(0, target - now);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);
        dEl.textContent = String(days).padStart(2, '0');
        hEl.textContent = String(hours).padStart(2, '0');
        mEl.textContent = String(mins).padStart(2, '0');
        sEl.textContent = String(secs).padStart(2, '0');
    }
    update();
    setInterval(update, 1000);
})();

// CHRISTMAS FALLING SNOW
(function initSnow() {
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, flakes = [];

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const count = Math.min(65, Math.max(30, Math.floor(window.innerWidth / 22)));
    for (let i = 0; i < count; i++) {
        flakes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 2.6 + 1.2,
            speedY: Math.random() * 0.9 + 0.45,
            speedX: (Math.random() - 0.5) * 0.45,
            alpha: Math.random() * 0.55 + 0.3
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const isLight = document.body.classList.contains('light-mode');
        for (let i = 0; i < flakes.length; i++) {
            const f = flakes[i];
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = isLight ? `rgba(56, 189, 248, ${f.alpha})` : `rgba(255, 255, 255, ${f.alpha})`;
            ctx.fill();
            f.y += f.speedY;
            f.x += f.speedX + Math.sin(f.y * 0.015) * 0.25;
            if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
            if (f.x > w + 5) f.x = -5;
            if (f.x < -5) f.x = w + 5;
        }
        requestAnimationFrame(draw);
    }
    draw();
})();

// ===== NOEL EXTRA (dán vào cuối noel.js) =====
(function () {
    // 1) Dây đèn trên mọi khung nội dung chưa có đèn
    function bulbs(n) { return '<span class="xmas-bulb"></span>'.repeat(n); }
    document.querySelectorAll('.page-section .xmas-panel:not(.acc-card)').forEach(function (p) {
        if (p.querySelector('.xmas-lights')) return;
        var d = document.createElement('div');
        d.className = 'xmas-lights'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = bulbs(16);
        p.insertBefore(d, p.firstChild);
    });

    // 2) Thêm biểu tượng Noel vào tiêu đề mục chưa có emoji
    var icons = ['🎄', '🎁', '⛄', '🔔', '🦌'], i = 0;
    document.querySelectorAll('.page-section h3').forEach(function (h) {
        if (/\p{Extended_Pictographic}/u.test(h.textContent)) return;
        h.insertAdjacentText('afterbegin', icons[i++ % icons.length] + ' ');
    });

    // 3) Bóng đèn nhấp nháy quanh vòng quay
    var wo = document.querySelector('.wheel-outer');
    if (wo) {
        var cols = ['#ef4444', '#22c55e', '#facc15', '#38bdf8'];
        for (var k = 0; k < 20; k++) {
            var b = document.createElement('span');
            b.className = 'wheel-bulb';
            b.style.background = cols[k % 4];
            b.style.boxShadow = '0 0 10px ' + cols[k % 4];
            b.style.transform = 'rotate(' + (k * 18) + 'deg) translateY(-152px)';
            b.style.animationDelay = (k * 0.12) + 's';
            wo.appendChild(b);
        }
    }

    // 4) Dải trang trí chân trang
    var ft = document.querySelector('footer');
    if (ft) {
        var deco = document.createElement('div');
        deco.className = 'xmas-footer-deco';
        deco.innerHTML = '🎄 ⛄ 🎁 🎅 🎁 ⛄ 🎄<small>MERRY CHRISTMAS &amp; HAPPY NEW YEAR 2027</small>';
        ft.insertBefore(deco, ft.firstChild);
    }

    // 5) Pháo giấy Noel khi mua thành công / trúng thưởng / đăng nhập
    var sprites = ['🎁', '🎄', '❄️', '⭐', '🔔', '🍬'];
    function burst() {
        for (var n = 0; n < 36; n++) {
            var el = document.createElement('span');
            el.textContent = sprites[Math.floor(Math.random() * sprites.length)];
            el.style.cssText = 'position:fixed;left:50%;top:40%;font-size:' + (16 + Math.random() * 16) + 'px;z-index:10002;pointer-events:none;';
            document.body.appendChild(el);
            var dx = (Math.random() - 0.5) * window.innerWidth * 0.9;
            var dy = (Math.random() - 0.7) * window.innerHeight * 0.8;
            el.animate(
                [{ transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
                 { transform: 'translate(' + dx + 'px,' + (dy + 260) + 'px) rotate(' + (Math.random() * 720 - 360) + 'deg)', opacity: 0 }],
                { duration: 1500 + Math.random() * 900, easing: 'cubic-bezier(.2,.8,.3,1)' }
            ).onfinish = (function (e) { return function () { e.remove(); }; })(el);
        }
    }
    // Module của site chạy sau script này, nên đợi 'load' rồi mới bọc customAlert
    window.addEventListener('load', function () {
        var orig = window.customAlert;
        if (typeof orig !== 'function') return;
        window.customAlert = function (msg, type) {
            if (type === 'success' && /trúng|Mua thành công|Đăng nhập thành công|Tạo tài khoản/.test(msg)) burst();
            return orig(msg, type);
        };
    });

    // 6) Xe tuyết ông già Noel bay ngang mỗi ~45 giây
    var sl = document.createElement('div');
    sl.id = 'xmas-sleigh'; sl.textContent = '🦌🦌🛷🎅';
    document.body.appendChild(sl);
    function fly() { sl.classList.remove('fly'); void sl.offsetWidth; sl.classList.add('fly'); }
    setTimeout(fly, 6000); setInterval(fly, 45000);

    // 7) Nút bật/tắt tuyết rơi
    var btn = document.createElement('button');
    btn.id = 'snow-toggle'; btn.type = 'button'; btn.title = 'Bật/tắt tuyết rơi'; btn.textContent = '❄';
    btn.addEventListener('click', function () {
        var c = document.getElementById('snow-canvas');
        if (!c) return;
        var off = c.style.display !== 'none';
        c.style.display = off ? 'none' : '';
        btn.classList.toggle('off', off);
    });
    document.body.appendChild(btn);
})();
// FLOATING ZALO BUTTON
(function initFloatingZalo() {
    if (document.getElementById('zalo-floating-btn')) return;
    const zaloBtn = document.createElement('a');
    zaloBtn.id = 'zalo-floating-btn';
    zaloBtn.href = 'https://zalo.me/0334671178';
    zaloBtn.target = '_blank';
    zaloBtn.rel = 'noopener noreferrer';
    zaloBtn.title = 'Chat Zalo Admin: 0334671178';
    zaloBtn.setAttribute('aria-label', 'Chat Zalo Admin');
    zaloBtn.innerHTML = '<span class="zalo-label">Zalo</span>';
    document.body.appendChild(zaloBtn);
})();
// NÚT BẬT/TẮT NHẠC NỀN
(function initBgMusic() {
    if (document.getElementById('music-toggle')) return;
    const audio = document.createElement('audio');
    audio.src = 'nhacnoel.mp3.mp3'; // Đổi thành đúng tên file .mp3 của bạn
    audio.loop = true;
    audio.volume = 0.35; // Âm lượng vừa phải (0.1 đến 1.0)
    document.body.appendChild(audio);

    const btn = document.createElement('button');
    btn.id = 'music-toggle';
    btn.type = 'button';
    btn.title = 'Bật/tắt nhạc nền';
    btn.className = 'off';
    btn.textContent = '🎵';
    document.body.appendChild(btn);

    let isPlaying = false;
    btn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            isPlaying = false;
            btn.classList.remove('playing');
            btn.classList.add('off');
            btn.textContent = '🔇';
        } else {
            audio.play().then(() => {
                isPlaying = true;
                btn.classList.remove('off');
                btn.classList.add('playing');
                btn.textContent = '🎵';
            }).catch(() => {});
        }
    });
})();