const container = document.getElementById('articlesContainer');
const publishBtn = document.getElementById('publishBtn');
const themeToggle = document.getElementById('themeToggle');

function displayArticles(filterTag = 'الكل') {
    const container = document.getElementById('articlesContainer');
    container.innerHTML = ''; // تفريغ الحاوية دائماً في بداية الدالة

    let articles = JSON.parse(localStorage.getItem('myArticles')) || [];

    // زر إظهار الكل (يظهر فقط إذا كنا مفلترين)
    if (filterTag !== 'الكل') {
        const resetBtn = document.createElement('button');
        resetBtn.innerText = "× إظهار كافة الأبحاث";
        resetBtn.className = "reset-filter-btn"; // كلاس للتنسيق
        resetBtn.onclick = () => displayArticles('الكل');
        container.appendChild(resetBtn);
    }

    articles.forEach((art, index) => {
        // شرط الفلترة
        if (filterTag !== 'الكل' && art.tag !== filterTag) return;

        const card = document.createElement('div');
        card.className = 'article-card';
        card.innerHTML = `
            <span class="badge" onclick="displayArticles('${art.tag}')" style="cursor:pointer;">${art.tag}</span>
            <h3>${art.title}</h3>
            <p>بقلم: <a href="profile.html?name=${encodeURIComponent(art.author)}" style="color:blue; text-decoration:underline;">${art.author}</a></p>
            <button onclick="window.location.href='article.html?id=${index}'">قراءة البحث</button>
        `;
        container.appendChild(card);
    });
}

// تفعيل الأزرار
if (publishBtn) {
    publishBtn.addEventListener('click', () => window.location.href = 'editor.html');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });
}
const searchInput = document.getElementById('searchInput');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.article-card');
        
        cards.forEach(card => {
            const title = card.querySelector('h3').innerText.toLowerCase();
            if (title.includes(searchTerm)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}
// تشغيل
displayArticles();