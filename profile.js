document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const authorName = urlParams.get('name');
    const allArticles = JSON.parse(localStorage.getItem('myArticles')) || [];

    // 1. تحديث المعلومات الأساسية
    if (authorName) {
        document.getElementById('authorName').innerText = authorName;
        document.getElementById('authorPic').src = `https://ui-avatars.com/api/?name=${encodeURIComponent(authorName)}&background=1A365D&color=fff&size=150`;
    }

    // 2. فلترة الأبحاث الخاصة بهذا الكاتب
    const authorArticles = allArticles.filter(art => art.author === authorName);
    const container = document.getElementById('authorArticles');
    document.getElementById('articlesCount').innerText = `المقالات المنشورة (${authorArticles.length})`;

    authorArticles.forEach((art, index) => {
        const card = document.createElement('div');
        card.className = 'article-card';
        card.innerHTML = `
            <span class="article-date">${art.tag}</span>
            <h3 class="article-title">${art.title}</h3>
            <a href="article.html?id=${index}" class="read-more">قراءة المقال كاملًا &larr;</a>
        `;
        container.appendChild(card);
    });

    // 3. تفعيل الأزرار والوضع الليلي
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
        themeToggle.textContent = isDark ? 'الوضع الليلي' : 'الوضع النهاري';
    });
});