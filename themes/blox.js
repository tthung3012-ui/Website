// Floating Zalo Support Button
(function initFloatingZalo() {
    if (document.getElementById('zalo-floating-btn')) return;
    const zaloBtn = document.createElement('a');
    zaloBtn.id = 'zalo-floating-btn';
    zaloBtn.href = 'https://zalo.me/0334671178';
    zaloBtn.target = '_blank';
    zaloBtn.rel = 'noopener noreferrer';
    zaloBtn.title = 'Hỗ trợ Zalo Admin: 0334671178';
    zaloBtn.setAttribute('aria-label', 'Chat Zalo Admin');
    zaloBtn.innerHTML = '<span class="zalo-label">Zalo</span>';
    document.body.appendChild(zaloBtn);
})();