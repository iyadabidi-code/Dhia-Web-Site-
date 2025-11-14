// الوضع الليلي
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    themeBtn.textContent = document.body.classList.contains('dark-mode') ? 'وضع نهاري' : 'وضع ليلي';
});

// تغيير اللغة
const langBtn = document.getElementById('lang-toggle');
langBtn.addEventListener('click', () => {
    if (langBtn.textContent === 'English') {
        document.documentElement.lang = 'en';
        document.getElementById('title').textContent = "Hello! I'm Dhia";
        document.getElementById('subtitle').textContent = "Welcome to my personal website 🎮";
        document.getElementById('nav-projects').textContent = "Projects";
        document.getElementById('nav-engine').textContent = "Game Engine";
        document.getElementById('nav-contact').textContent = "Contact";
        document.getElementById('projects-title').textContent = "My Projects";
        document.getElementById('projects-desc').textContent = "Check out the games I made:";
        document.getElementById('projects-button').textContent = "Visit my projects on itch.io";
        document.getElementById('engine-title').textContent = "Game Engine I Use";
        document.getElementById('engine-desc').textContent = "I develop my games using:";
        document.getElementById('engine-button').textContent = "Godot Engine";
        document.getElementById('contact-title').textContent = "Contact Me";
        document.getElementById('contact-desc').textContent = "Follow us on YouTube:";
        document.getElementById('contact-button1').textContent = "My YouTube Channel";
        document.getElementById('contact-button2').textContent = "My Friend's YouTube";
        document.getElementById('app-button').textContent = "Open App";
        langBtn.textContent = 'عربي';
    } else {
        document.documentElement.lang = 'ar';
        document.getElementById('title').textContent = "مرحبًا! أنا ضياء";
        document.getElementById('subtitle').textContent = "مرحبًا بك في موقعي الشخصي 🎮";
        document.getElementById('nav-projects').textContent = "مشاريعي";
        document.getElementById('nav-engine').textContent = "محرك الألعاب";
        document.getElementById('nav-contact').textContent = "تواصل معنا";
        document.getElementById('projects-title').textContent = "مشاريعي";
        document.getElementById('projects-desc').textContent = "اكتشف الألعاب التي صنعتها:";
        document.getElementById('projects-button').textContent = "زيارة مشاريعي على itch.io";
        document.getElementById('engine-title').textContent = "محرك الألعاب الذي أستخدمه";
        document.getElementById('engine-desc').textContent = "أطور ألعابي باستخدام:";
        document.getElementById('engine-button').textContent = "Godot Engine";
        document.getElementById('contact-title').textContent = "تواصل معنا";
        document.getElementById('contact-desc').textContent = "تابعنا على YouTube:";
        document.getElementById('contact-button1').textContent = "قناتي على YouTube";
        document.getElementById('contact-button2').textContent = "قناة صديقي على YouTube";
        document.getElementById('app-button').textContent = "فتح التطبيق";
        langBtn.textContent = 'English';
    }
});
