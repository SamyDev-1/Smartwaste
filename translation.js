const translations = {
    en: {
        // Nav
        "nav_features": "Features",
        "nav_how_it_works": "How it Works",
        "nav_dashboard": "Dashboard",
        "nav_testimonials": "Testimonials",
        "nav_faq": "FAQ",
        "nav_login": "Login",
        "nav_signup": "Sign Up",

        // Hero
        "hero_title": "Revolutionizing Waste Management through <span class='highlight'>Artificial Intelligence</span>",
        "hero_desc": "Real-time sorting, predictive logistics, and carbon footprint tracking for a sustainable future.",
        "hero_cta": "Get Started",

        // Sections
        "section_features_title": "Why SmartWaste AI?",
        "section_features_desc": "Advanced technology for a cleaner planet.",

        "section_dashboard_title": "Live Dashboard Preview",
        "section_dashboard_desc": "Monitor efficiency and impact in real-time.",
        "preview_login_btn": "Login to my Dashboard",

        "section_process_title": "How It Works",
        "section_process_desc": "Seamless integration from bin to recycling plant.",

        "section_faq_title": "Frequently Asked Questions",

        // Dashboard Sidebar
        "dash_nav_dashboard": "Dashboard",
        "dash_nav_operations": "Operations",
        "dash_nav_logistics": "Logistics",
        "dash_nav_reports": "Reports",
        "dash_nav_settings": "Settings",
        "dash_nav_logout": "Logout",

        // Dashboard Header
        "dash_header_title": "Dashboard Overview",
        "dash_header_desc": "Real-time analytics & waste reduction insights.",
        "dash_header_admin": "Admin Access",

        // Dashboard Metrics
        "metric_loss": "Monthly Loss (MAD)",
        "metric_loss_trend": "2.4% vs last week",
        "metric_ratio": "Waste Ratio %",
        "metric_ratio_trend": "1.2% efficiency gain",
        "metric_critical": "Critical Item",
        "metric_critical_trend": "High spoilage rate detected",

        // Dashboard Chart
        "chart_title": "Waste Trend Analysis",
        "chart_weekly": "Weekly",
        "chart_monthly": "Monthly",
        "chart_yearly": "Yearly",

        // Dashboard AI
        "ai_title": "AI Smart Recommendation",
        "ai_desc": "Analysis suggests <strong style='color: #fff;'>Fish production</strong> exceeds demand. Reduce by <strong>20%</strong> tomorrow to prevent projected waste.",
        "ai_btn": "Apply Optimization"
    },
    ar: {
        // Nav
        "nav_features": "المميزات",
        "nav_how_it_works": "كيف يعمل",
        "nav_dashboard": "لوحة القيادة",
        "nav_testimonials": "آراء العملاء",
        "nav_faq": "الأسئلة الشائعة",
        "nav_login": "دخول",
        "nav_signup": "تجهيز حساب",

        // Hero
        "hero_title": "ثورة في إدارة النفايات من خلال <span class='highlight'>الذكاء الاصطناعي</span>",
        "hero_desc": "فرز في الوقت الفعلي، لوجستيات تنبؤية، وتتبع البصمة الكربونية لمستقبل مستدام.",
        "hero_cta": "ابدأ الآن",

        // Sections
        "section_features_title": "لماذا SmartWaste AI؟",
        "section_features_desc": "تكنولوجيا متطورة لكوكب أنظف.",

        "section_dashboard_title": "معاينة لوحة القيادة الحية",
        "section_dashboard_desc": "راقب الكفاءة والتأثير في الوقت الفعلي.",
        "preview_login_btn": "تسجيل الدخول إلى لوحة القيادة",

        "section_process_title": "كيف يعمل",
        "section_process_desc": "تكامل سلس من الصندوق إلى محطة إعادة التدوير.",

        "section_faq_title": "الأسئلة الشائعة",

        // Dashboard Sidebar
        "dash_nav_dashboard": "لوحة القيادة",
        "dash_nav_operations": "العمليات",
        "dash_nav_logistics": "اللوجستيات",
        "dash_nav_reports": "التقارير",
        "dash_nav_settings": "الإعدادات",
        "dash_nav_logout": "تسجيل خروج",

        // Dashboard Header
        "dash_header_title": "نظرة عامة",
        "dash_header_desc": "تحليلات في الوقت الفعلي ورؤى للحد من النفايات.",
        "dash_header_admin": "وصول المشرف",

        // Dashboard Metrics
        "metric_loss": "الخسارة الشهرية (د.م)",
        "metric_loss_trend": "2.4% مقابل الأسبوع الماضي",
        "metric_ratio": "نسبة النفايات %",
        "metric_ratio_trend": "1.2% مكاسب الكفاءة",
        "metric_critical": "عنصر حرج",
        "metric_critical_trend": "تم اكتشاف معدل تلف مرتفع",

        // Dashboard Chart
        "chart_title": "تحليل اتجاه النفايات",
        "chart_weekly": "أسبوعي",
        "chart_monthly": "شهري",
        "chart_yearly": "سنوي",

        // Dashboard AI
        "ai_title": "توصية ذكية من AI",
        "ai_desc": "تشير التحليلات إلى أن <strong style='color: #fff;'>إنتاج الأسماك</strong> يتجاوز الطلب. قلل بنسبة <strong>20%</strong> غداً لمنع الهدر المتوقع.",
        "ai_btn": "تطبيق التحسين"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Check LocalStorage
    const savedLang = localStorage.getItem('lang') || 'en';
    setLanguage(savedLang);

    // 2. Button Logic
    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const currentLang = localStorage.getItem('lang') || 'en';
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            setLanguage(newLang);
        });
    }
});

function setLanguage(lang) {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    // Set Direction
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
    } else {
        document.documentElement.dir = 'ltr';
    }

    // Update Text
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key]; // Using innerHTML to support spans
        }
    });

    // Update Button Text
    const toggleBtn = document.getElementById('lang-toggle');
    if (toggleBtn) {
        if (lang === 'ar') {
            toggleBtn.innerHTML = '<i class="fas fa-globe"></i> English';
            toggleBtn.style.fontFamily = 'Inter, sans-serif'; // switch font back for english Text
        } else {
            toggleBtn.innerHTML = '<i class="fas fa-globe"></i> العربية';
            toggleBtn.style.fontFamily = "'Cairo', sans-serif"; // Use Arabic font if available
        }
    }
}
