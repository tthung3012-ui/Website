/* =========================================================
   TẾT NGUYÊN ĐÁN 2027 (XUÂN ĐINH MÙI) — themes/tet.js  v2
   Tải SAU themes/blox.js (cuối body). Chạy sau khi module Firebase
   đã gắn xong customAlert / setLanguage. Không đụng Firebase,
   không đụng logic mua bán, ví, bảo mật.
   ========================================================= */
(function () {
    'use strict';
    if (window.__tetInit) return;
    window.__tetInit = true;

    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var isMobile = window.innerWidth < 768;

    // ---------- SVG dùng chung ----------
    var LANTERN_SVG =
        '<svg viewBox="0 0 40 62" aria-hidden="true">' +
        '<line x1="20" y1="0" x2="20" y2="7" stroke="#fde68a" stroke-width="1.4"/>' +
        '<rect x="15" y="6" width="10" height="4" rx="1.5" fill="#b45309"/>' +
        '<ellipse cx="20" cy="30" rx="16" ry="18" fill="#dc2626" stroke="#fbbf24" stroke-width="1.2"/>' +
        '<rect x="4.5" y="22" width="31" height="2" fill="#fde68a" opacity=".9"/>' +
        '<rect x="4.5" y="36" width="31" height="2" fill="#fde68a" opacity=".9"/>' +
        '<rect x="15" y="46" width="10" height="3.5" rx="1" fill="#b45309"/>' +
        '<path d="M20 50 V57 M17.5 57 L20 60 L22.5 57" stroke="#fbbf24" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
        '</svg>';

    function flower(x, y, s, fill, stroke) {
        var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">';
        for (var i = 0; i < 5; i++) {
            g += '<ellipse cx="0" cy="-7" rx="4.3" ry="6.4" transform="rotate(' + (i * 72) + ')" fill="' + fill + '" stroke="' + stroke + '" stroke-width=".6"/>';
        }
        return g + '<circle r="2.3" fill="#b45309"/></g>';
    }
    function branchSvg(kind) {
        var mai = kind === 'mai';
        var fill = mai ? '#fde047' : '#fbcfe8';
        var stroke = mai ? '#ca8a04' : '#db2777';
        return '<svg viewBox="0 0 120 120" aria-hidden="true">' +
            '<path d="M6 116 Q44 74 72 56 T114 10" stroke="#7c2d12" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
            '<path d="M72 56 Q84 46 96 48" stroke="#7c2d12" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
            '<path d="M44 86 Q36 78 26 80" stroke="#7c2d12" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
            flower(72, 56, 1.05, fill, stroke) +
            flower(96, 30, 0.9, fill, stroke) +
            flower(50, 84, 0.8, fill, stroke) +
            flower(112, 14, 0.7, fill, stroke) +
            flower(26, 80, 0.55, fill, stroke) +
            '</svg>';
    }

    // ---------- 1. Tích xanh (thành công) & dấu X đỏ (thất bại) ----------
    window.tetTickHtml = function (size) {
        var s = size || 56;
        return '<svg class="tet-tick" viewBox="0 0 56 56" width="' + s + '" height="' + s + '" aria-hidden="true">' +
            '<circle class="c" cx="28" cy="28" r="26"/>' +
            '<path class="k" d="M17 29 L25 37 L40 21"/>' +
            '</svg>';
    };
    window.tetXHtml = function (size, extraClass) {
        var s = size || 56;
        return '<span class="tet-x-wrap ' + (extraClass || '') + '">' +
            '<svg class="tet-x" viewBox="0 0 56 56" width="' + s + '" height="' + s + '" aria-hidden="true">' +
            '<circle class="c" cx="28" cy="28" r="26"/>' +
            '<path class="x1" d="M21 21 L35 35"/>' +
            '<path class="x2" d="M35 21 L21 35"/>' +
            '</svg></span>';
    };

    // ---------- 2. Pháo hoa nhỏ ----------
    var SPARK_COLORS = ['#fde68a', '#fbbf24', '#f59e0b', '#ef4444', '#fff7ed'];
    function removeLater(el) { return function () { el.remove(); }; }
    window.tetBurst = function (x, y, n) {
        if (reduceMotion) return;
        var cx = (x != null) ? x : window.innerWidth / 2;
        var cy = (y != null) ? y : window.innerHeight * 0.35;
        var count = n || (isMobile ? 16 : 26);
        for (var i = 0; i < count; i++) {
            var s = document.createElement('span');
            s.className = 'tet-spark';
            var a = Math.random() * Math.PI * 2;
            var d = 60 + Math.random() * 90;
            s.style.left = cx + 'px';
            s.style.top = cy + 'px';
            s.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
            s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
            s.style.setProperty('--dy', (Math.sin(a) * d).toFixed(1) + 'px');
            document.body.appendChild(s);
            setTimeout(removeLater(s), 1000);
        }
    };

    // ---------- 3. Toast (type: 'success' | 'error') ----------
    window.tetToast = function (msg, type) {
        var c = document.getElementById('toast-container');
        if (!c) return;
        var t = document.createElement('div');
        t.className = 'toast-item';
        t.innerHTML = (type === 'error') ? window.tetXHtml(22) : window.tetTickHtml(22);
        var span = document.createElement('span');
        span.textContent = msg;
        t.appendChild(span);
        c.appendChild(t);
        setTimeout(function () {
            t.style.opacity = '0';
            setTimeout(function () { t.remove(); }, 250);
        }, 2600);
    };

    function upgradeToastIcons(root) {
        root.querySelectorAll('.toast-item > i').forEach(function (i) {
            var wrap = document.createElement('span');
            wrap.innerHTML = window.tetTickHtml(22);
            i.replaceWith(wrap.firstElementChild);
        });
    }

    // ---------- 4. Đánh dấu "Thất bại" trong lịch sử / ví / thông báo ----------
    function tagFailures(root) {
        if (!root) return;
        root.querySelectorAll('span, div, td').forEach(function (el) {
            if (el.dataset.tetX) return;
            if (el.childElementCount === 0 && el.textContent.trim() === 'Thất bại') {
                el.dataset.tetX = '1';
                el.insertAdjacentHTML('afterbegin', window.tetXHtml(13, 'tet-x-mini'));
            }
        });
    }

    // ---------- 5. Gắn quan sát DOM sau khi DOM sẵn sàng ----------
    function start() {
        // Toast có sẵn của blox.js (<i>) -> tích xanh động
        var tc = document.getElementById('toast-container');
        if (tc && 'MutationObserver' in window) {
            new MutationObserver(function () { upgradeToastIcons(tc); }).observe(tc, { childList: true });
        }

        // Theo dõi trạng thái "Thất bại" trong 3 khung
        if ('MutationObserver' in window) {
            ['wallet-tx-list', 'history-list', 'notif-list'].forEach(function (id) {
                var root = document.getElementById(id);
                if (!root) return;
                tagFailures(root);
                new MutationObserver(function () { tagFailures(root); })
                    .observe(root, { childList: true, subtree: true });
            });
        }

        // ---------- 6. Modal: thành công = tích xanh, lỗi/cảnh báo = X đỏ ----------
        var origAlert = window.customAlert;
        if (typeof origAlert === 'function') {
            window.customAlert = function (msg, type) {
                var p = origAlert.apply(this, arguments);
                var icon = document.getElementById('modal-icon');
                if (type === 'success' && icon) {
                    icon.innerHTML = window.tetTickHtml(44);
                    icon.className = 'tet-modal-tick w-12 h-12 rounded-2xl flex items-center justify-center bg-emerald-500/15';
                    window.tetBurst(null, null, isMobile ? 14 : 22);
                } else if ((type === 'error' || type === 'warning') && icon) {
                    icon.innerHTML = window.tetXHtml(44);
                    icon.className = 'tet-modal-x w-12 h-12 rounded-2xl flex items-center justify-center bg-rose-500/15';
                }
                return p;
            };
        }

        // ---------- 7. Đổi theme / ngôn ngữ: chuyển mượt + toast ----------
        function flashRoot(cls, ms) {
            var h = document.documentElement;
            h.classList.add(cls);
            setTimeout(function () { h.classList.remove(cls); }, ms);
        }
        document.addEventListener('click', function (e) {
            var t = e.target;
            if (!t || !t.closest) return;
            if (t.closest('#theme-toggle')) {
                flashRoot('tet-switching', 520);
                setTimeout(function () {
                    var light = document.body.classList.contains('light-mode');
                    window.tetToast(light ? 'Đã chuyển sang chế độ sáng' : 'Đã chuyển sang chế độ tối', 'success');
                }, 0);
            }
        }, true);

        if (typeof window.setLanguage === 'function') {
            var origSetLang = window.setLanguage;
            window.setLanguage = function (lang) {
                origSetLang.apply(this, arguments);
                flashRoot('tet-lang', 480);
                window.tetToast(lang === 'en' ? 'Language: English' : 'Đã chuyển sang Tiếng Việt', 'success');
            };
        }

        // ---------- 8. Hoa rơi + bụi vàng ----------
        if (!reduceMotion) {
            var PETAL_MAI = '<svg viewBox="0 0 24 24"><path d="M12 2C17 6 18.5 14 12 22C5.5 14 7 6 12 2Z" fill="#fde047" stroke="#ca8a04" stroke-width=".6"/></svg>';
            var PETAL_DAO = '<svg viewBox="0 0 24 24"><path d="M12 2C17 6 18.5 14 12 22C5.5 14 7 6 12 2Z" fill="#fbcfe8" stroke="#db2777" stroke-width=".6"/></svg>';
            var box = document.createElement('div');
            box.id = 'tet-petals';
            box.setAttribute('aria-hidden', 'true');
            var petalCount = isMobile ? 10 : 18;
            var dustCount = isMobile ? 6 : 12;
            var k;
            for (k = 0; k < petalCount; k++) {
                var p = document.createElement('div');
                p.className = 'tet-petal';
                p.innerHTML = Math.random() < 0.5 ? PETAL_MAI : PETAL_DAO;
                p.style.left = (Math.random() * 100).toFixed(1) + '%';
                p.style.setProperty('--sz', (9 + Math.random() * 10).toFixed(0) + 'px');
                p.style.setProperty('--op', (0.5 + Math.random() * 0.45).toFixed(2));
                p.style.setProperty('--dur', (12 + Math.random() * 10).toFixed(1) + 's');
                p.style.setProperty('--delay', (-Math.random() * 22).toFixed(1) + 's');
                p.style.setProperty('--drift', (Math.random() * 120 - 60).toFixed(0) + 'px');
                p.style.setProperty('--spin', (5 + Math.random() * 6).toFixed(1) + 's');
                box.appendChild(p);
            }
            for (k = 0; k < dustCount; k++) {
                var d = document.createElement('span');
                d.className = 'tet-dust';
                d.style.left = (Math.random() * 100).toFixed(1) + '%';
                d.style.top = (Math.random() * 100).toFixed(1) + '%';
                d.style.setProperty('--ds', (2 + Math.random() * 2).toFixed(1) + 'px');
                d.style.setProperty('--tw', (2.5 + Math.random() * 2.5).toFixed(1) + 's');
                d.style.setProperty('--td', (-Math.random() * 4).toFixed(1) + 's');
                box.appendChild(d);
            }
            document.body.appendChild(box);
        }

        // ---------- 9. Trang trí: cành hoa + câu đối + dải Tết trong hero ----------
        var hero = document.querySelector('.hero-surface');
        if (hero && !hero.querySelector('.tet-deco')) {
            var deco = document.createElement('div');
            deco.className = 'tet-deco';
            deco.setAttribute('aria-hidden', 'true');
            deco.innerHTML =
                '<span class="tet-branch l">' + branchSvg('mai') + '</span>' +
                '<span class="tet-branch r">' + branchSvg('dao') + '</span>' +
                '<span class="tet-couplet l">Vạn Sự Như Ý</span>' +
                '<span class="tet-couplet r">Phúc Lộc Thọ An</span>';
            hero.insertBefore(deco, hero.firstChild);
            var col = hero.querySelector('.lg\\:col-span-7');
            if (col) {
                var rib = document.createElement('div');
                rib.className = 'tet-ribbon';
                rib.innerHTML = '<span>Chúc Mừng Năm Mới</span><span class="tet-ribbon-dot tet-ribbon-year"></span><span class="tet-ribbon-year">Xuân Đinh Mùi 2027</span>';
                col.insertBefore(rib, col.firstChild);
            }
        }

        // ---------- 10. Đèn lồng treo dưới mép header + đánh dấu banner logo ----------
        var header = document.querySelector('.store-header');
        if (header && !header.querySelector('.tet-hang')) {
            header.insertAdjacentHTML('beforeend',
                '<span class="tet-hang l">' + LANTERN_SVG + '</span>' +
                '<span class="tet-hang r">' + LANTERN_SVG + '</span>');
        }
        var logo = header && header.querySelector('img[alt="Logo"]');
        if (logo) logo.classList.add('tet-logo-banner');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
