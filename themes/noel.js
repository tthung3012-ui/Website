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