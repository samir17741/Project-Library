// محتوى ملف script.js

document.addEventListener('DOMContentLoaded', () => {
    const bookCards = document.querySelectorAll('.book-card');

    bookCards.forEach(card => {
        // 1. تأثير التفاعل (Hover Effect)
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'scale(1.05)';
            card.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.2)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'scale(1)';
            card.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
        });

        // 2. تفعيل نقل البيانات عند النقر على زر القراءة
        const readBtn = card.querySelector('.read-btn');
        if (readBtn) {
            readBtn.addEventListener('click', (event) => {
                event.preventDefault(); // إيقاف عمل الرابط الثابت (href="#")

                const bookTitle = card.querySelector('h3').textContent; // التقاط عنوان الكتاب

                // بناء الرابط الديناميكي
                const targetUrl = `read-book.html?title=${encodeURIComponent(bookTitle)}`;

                window.location.href = targetUrl; // الانتقال للصفحة الجديدة
            });
        }
    });
});