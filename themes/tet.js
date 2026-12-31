/* =========================================================
   TẾT NGUYÊN ĐÁN — themes/tet.js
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

    function start() {
        // 1. Tích xanh động dùng chung
        window.tetTickHtml = function (size) {
            var s = size || 56;
            return '<svg class="tet-tick" viewBox="0 0 56 56" width="' + s + '" height="' + s + '" aria-hidden="true">' +
                '<circle class="c" cx="28" cy="28" r="26"/>' +
                '<path class="k" d="M17 29 L25 37 L40 21"/>' +
                '</svg>';
        };

        // 2. Pháo hoa / tia sáng nhỏ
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

        // 3. Toast có tích xanh (dùng cho đổi theme / ngôn ngữ)
        window.tetToast = function (msg) {
            var c = document.getElementById('toast-container');
            if (!c) return;
            var t = document.createElement('div');
            t.className = 'toast-item';
            t.innerHTML = window.tetTickHtml(22);
            var span = document.createElement('span');
            span.textContent = msg;
            t.appendChild(span);
            c.appendChild(t);
            setTimeout(function () {
                t.style.opacity = '0';
                setTimeout(function () { t.remove(); }, 250);
            }, 2400);
        };

        // Toast có sẵn của blox.js (showToast dùng <i> icon) -> đổi thành tích xanh động
        function upgradeToastIcons(root) {
            root.querySelectorAll('.toast-item > i').forEach(function (i) {
                var wrap = document.createElement('span');
                wrap.innerHTML = window.tetTickHtml(22);
                i.replaceWith(wrap.firstElementChild);
            });
        }
        var tc = document.getElementById('toast-container');
        if (tc && 'MutationObserver' in window) {
            new MutationObserver(function () { upgradeToastIcons(tc); }).observe(tc, { childList: true });
        }

        // 4. Modal thành công (đăng nhập, đăng ký, khôi phục, mua hàng, nạp, lưu, đổi mật khẩu...)
        var origAlert = window.customAlert;
        if (typeof origAlert === 'function') {
            window.customAlert = function (msg, type) {
                var p = origAlert.apply(this, arguments);
                if (type === 'success') {
                    var icon = document.getElementById('modal-icon');
                    if (icon) {
                        icon.innerHTML = window.tetTickHtml(44);
                        icon.className = 'tet-modal-tick w-12 h-12 rounded-2xl flex items-center justify-center bg-emerald-500/15';
                    }
                    window.tetBurst(null, null, isMobile ? 14 : 22);
                }
                return p;
            };
        }

        // 5. Đổi theme sáng/tối: chuyển mượt + toast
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
                    window.tetToast(light ? 'Đã chuyển sang chế độ sáng' : 'Đã chuyển sang chế độ tối');
                }, 0);
            }
        }, true);

        // 6. Đổi ngôn ngữ: chuyển mượt + toast
        if (typeof window.setLanguage === 'function') {
            var origSetLang = window.setLanguage;
            window.setLanguage = function (lang) {
                origSetLang.apply(this, arguments);
                flashRoot('tet-lang', 480);
                window.tetToast(lang === 'en' ? 'Language: English' : 'Đã chuyển sang Tiếng Việt');
            };
        }

        // 7. Hoa rơi
        if (!reduceMotion) {
            var PETAL_MAI = '<svg viewBox="0 0 24 24"><path d="M12 2C17 6 18.5 14 12 22C5.5 14 7 6 12 2Z" fill="#fde047" stroke="#ca8a04" stroke-width=".6"/></svg>';
            var PETAL_DAO = '<svg viewBox="0 0 24 24"><path d="M12 2C17 6 18.5 14 12 22C5.5 14 7 6 12 2Z" fill="#fbcfe8" stroke="#db2777" stroke-width=".6"/></svg>';
            var box = document.createElement('div');
            box.id = 'tet-petals';
            box.setAttribute('aria-hidden', 'true');
            var count = isMobile ? 12 : 22;
            for (var k = 0; k < count; k++) {
                var p = document.createElement('div');
                p.className = 'tet-petal';
                p.innerHTML = Math.random() < 0.5 ? PETAL_MAI : PETAL_DAO;
                p.style.left = (Math.random() * 100).toFixed(1) + '%';
                p.style.setProperty('--sz', (9 + Math.random() * 11).toFixed(0) + 'px');
                p.style.setProperty('--op', (0.5 + Math.random() * 0.45).toFixed(2));
                p.style.setProperty('--dur', (10 + Math.random() * 10).toFixed(1) + 's');
                p.style.setProperty('--delay', (-Math.random() * 20).toFixed(1) + 's');
                p.style.setProperty('--drift', (Math.random() * 120 - 60).toFixed(0) + 'px');
                p.style.setProperty('--spin', (4 + Math.random() * 6).toFixed(1) + 's');
                box.appendChild(p);
            }
            document.body.appendChild(box);
        }

        // 8. Trang trí hero: đèn lồng, câu đối, dải Chúc Mừng Năm Mới
        var LANTERN_SVG = '<svg viewBox="0 0 40 62" aria-hidden="true">' +
            '<line x1="20" y1="0" x2="20" y2="7" stroke="#fde68a" stroke-width="1.4"/>' +
            '<rect x="15" y="6" width="10" height="4" rx="1.5" fill="#b45309"/>' +
            '<ellipse cx="20" cy="30" rx="16" ry="18" fill="#dc2626" stroke="#fbbf24" stroke-width="1.2"/>' +
            '<rect x="4.5" y="22" width="31" height="2" fill="#fde68a" opacity=".9"/>' +
            '<rect x="4.5" y="36" width="31" height="2" fill="#fde68a" opacity=".9"/>' +
            '<rect x="15" y="46" width="10" height="3.5" rx="1" fill="#b45309"/>' +
            '<path d="M20 50 V57 M17.5 57 L20 60 L22.5 57" stroke="#fbbf24" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
            '</svg>';
        var hero = document.querySelector('.hero-surface');
        if (hero && !hero.querySelector('.tet-deco')) {
            var deco = document.createElement('div');
            deco.className = 'tet-deco';
            deco.setAttribute('aria-hidden', 'true');
            deco.innerHTML =
                '<span class="tet-lantern l">' + LANTERN_SVG + '</span>' +
                '<span class="tet-lantern r">' + LANTERN_SVG + '</span>' +
                '<span class="tet-couplet l">Vạn Sự Như Ý</span>' +
                '<span class="tet-couplet r">Phúc Lộc Thọ An</span>';
            hero.insertBefore(deco, hero.firstChild);
            var col = hero.querySelector('.lg\\:col-span-7');
            if (col) {
                var rib = document.createElement('div');
                rib.className = 'tet-ribbon';
                rib.innerHTML = '<span>Chúc Mừng Năm Mới</span><span class="tet-ribbon-dot"></span><span>Xuân Đinh Mùi 2027</span>';
                col.insertBefore(rib, col.firstChild);
            }
        }
    }

    // Module Firebase của blox.js chạy trước DOMContentLoaded, nên đợi ở đây là an toàn
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
