// // Add this to your scriptlogin.js file

// document.addEventListener('DOMContentLoaded', () => {
//     // دکمه را بر اساس id که در HTML تعریف کردیم، انتخاب می‌کنیم
//     const loginRegisterButton = document.getElementById('loginRegisterBtn');

//     if (loginRegisterButton) {
//         // یک شنونده رویداد (event listener) برای کلیک روی دکمه اضافه می‌کنیم
//         loginRegisterButton.addEventListener('click', function() {
//             // کاربر را به صفحه login.html هدایت می‌کند
//             window.location.href = 'login.html'; 
//         });
//     }
// });
// // وقتی صفحه لود شد
// document.addEventListener("DOMContentLoaded", function () {
//   // دکمه‌ی Buy Tickets رو پیدا کن
//   const buyBtn = document.querySelector(".btn.btn-warning.rounded-pill");

//   // اگه دکمه پیدا شد، رویداد کلیک براش تعریف کن
//   if (buyBtn) {
//     buyBtn.addEventListener("click", function () {
//       // هدایت به صفحه BuyTickets.html
//       window.location.href = "BuyTickets.html";
//     });
//   }
// });

// document.addEventListener("DOMContentLoaded", function () {
//     // --- Existing code for Buy Tickets button ---
//     // (اگر کدی برای آن دارید، اینجا بگذارید)

//     // --- Code for See More Events ---
//     const seeMoreButton = document.getElementById('seeMoreBtn');
//     const moreEventsContainer = document.getElementById('moreEvents');

//     if (seeMoreButton && moreEventsContainer) {
//         seeMoreButton.addEventListener('click', function() {
//             // 1. فقط کلاس d-none را حذف می‌کنیم
//             moreEventsContainer.classList.remove('d-none');

//             // 2. مخفی کردن دکمه بعد از نمایش آیتم‌ها
//             this.classList.add('d-none');

//             // ✅ کارت‌ها به صورت ردیف و responsive نمایش داده می‌شوند
//         });
//     }
// });
// // ===== Change navbar background on scroll =====
// window.addEventListener("scroll", () => {
//   const navbar = document.querySelector(".glass-navbar");
//   if (window.scrollY > 60) {
//     navbar.classList.add("scrolled");
//   } else {
//     navbar.classList.remove("scrolled");
//   }
// });
// // === Handle "See More Events" button ===
// document.getElementById("seeMoreBtn").addEventListener("click", function () {
//   const moreEvents = document.getElementById("moreEvents");
//   moreEvents.classList.toggle("d-none");
//   this.textContent = moreEvents.classList.contains("d-none")
//     ? "See More Events →"
//     : "See Less ↑";
// });

// // === Handle event buttons navigation ===
// document.addEventListener("DOMContentLoaded", () => {
//   const buttons = document.querySelectorAll(".card button");

//   buttons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//       const title = btn.closest(".card").querySelector(".card-title").textContent.trim();

//       // Match the title and redirect accordingly
//       if (title.includes("Concert")) {
//         window.location.href = "concert.html";
//       } else if (title.includes("UI/UX")) {
//         window.location.href = "workshop.html";
//       } else if (title.includes("Startups")) {
//         window.location.href = "startup.html";
//       } else if (title.includes("Artificial Intelligence")) {
//         window.location.href = "ai.html";
//       } else if (title.includes("Food")) {
//         window.location.href = "food-festival.html";
//       } else if (title.includes("Art")) {
//         window.location.href = "art-exhibition.html";
//       } else {
//         alert("Page not available yet!");
//       }
//     });
//   });
// });


// Add this to your scriptlogin.js file

document.addEventListener('DOMContentLoaded', () => {
    // دکمه را بر اساس id که در HTML تعریف کردیم، انتخاب می‌کنیم
    const loginRegisterButton = document.getElementById('loginRegisterBtn');

    if (loginRegisterButton) {
        // یک شنونده رویداد (event listener) برای کلیک روی دکمه اضافه می‌کنیم
        loginRegisterButton.addEventListener('click', function() {
            // کاربر را به صفحه login.html هدایت می‌کند
            window.location.href = 'login.html'; 
        });
    }
});
// وقتی صفحه لود شد
document.addEventListener("DOMContentLoaded", function () {
  // دکمه‌ی Buy Tickets رو پیدا کن
  const buyBtn = document.querySelector(".btn.btn-warning.rounded-pill");

  // اگه دکمه پیدا شد، رویداد کلیک براش تعریف کن
  if (buyBtn) {
    buyBtn.addEventListener("click", function () {
      // هدایت به صفحه BuyTickets.html
      window.location.href = "BuyTickets.html";
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
    // --- Existing code for Buy Tickets button ---
    // (اگر کدی برای آن دارید، اینجا بگذارید)

    // --- Code for See More Events ---
    const seeMoreButton = document.getElementById('seeMoreBtn');
    const moreEventsContainer = document.getElementById('moreEvents');

    if (seeMoreButton && moreEventsContainer) {
        seeMoreButton.addEventListener('click', function() {
            // 1. فقط کلاس d-none را حذف می‌کنیم
            moreEventsContainer.classList.remove('d-none');

            // 2. مخفی کردن دکمه بعد از نمایش آیتم‌ها
            this.classList.add('d-none');

            // ✅ کارت‌ها به صورت ردیف و responsive نمایش داده می‌شوند
        });
    }
});
// ===== Change navbar background on scroll =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".glass-navbar");
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
// === Handle "See More Events" button ===
document.getElementById("seeMoreBtn").addEventListener("click", function () {
  const moreEvents = document.getElementById("moreEvents");
  moreEvents.classList.toggle("d-none");
  this.textContent = moreEvents.classList.contains("d-none")
    ? "See More Events →"
    : "See Less ↑";
});

// === Handle event buttons navigation ===
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".card button");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.closest(".card").querySelector(".card-title").textContent.trim();

      // Match the title and redirect accordingly
      if (title.includes("Concert")) {
        window.location.href = "concert.html";
      } else if (title.includes("UI/UX")) {
        window.location.href = "workshop.html";
      } else if (title.includes("Startups")) {
        window.location.href = "startup.html";
      } else if (title.includes("Artificial Intelligence")) {
        window.location.href = "ai.html";
      } else if (title.includes("Food")) {
        window.location.href = "food-festival.html";
      } else if (title.includes("Art")) {
        window.location.href = "art-exhibition.html";
      } else {
        alert("Page not available yet!");
      }
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const currentLangEl = document.getElementById('currentLang');

    // تعریف ترجمه‌ها
    const translations = {
        'en': {
            'title': 'Event Management System',
            'brand-name': 'Event System',
            'nav-home': 'HOME',
            'nav-events': 'EVENTS',
            'nav-vendor': 'VENDOR',
            'nav-contact': 'CONTACT',
            'nav-auth': 'Login / Register',
            'nav-buy': 'BUY TICKETS',
            'hero-title-1': 'Welcome to Event Management System',
            'hero-subtitle-1': 'Discover, manage, and attend amazing events around you.',
            'hero-btn-1': 'Explore Events',
            'hero-title-2': 'Host Your Own Event',
            'hero-subtitle-2': 'Create, customize, and share your event with the world.',
            'hero-btn-2': 'Create Event',
            'hero-title-3': 'Join Inspiring Workshops',
            'hero-subtitle-3': 'Learn from industry experts and expand your skills.',
            'hero-btn-3': 'View Workshops',
            'section-title': 'Upcoming Events',
            'event-title-1': 'Startups Conference',
            'event-title-2': 'UI/UX Design Workshop',
            'event-title-3': 'Artificial Intelligence Conference',
            'event-title-4': 'Pop Music Concert',
            'event-title-5': 'International Food Festival',
            'event-title-6': 'Modern Art Exhibition',
            'btn-view-details': 'View Details',
            'btn-register': 'Register',
            'btn-buy-tickets': 'Buy Tickets',
            'btn-join': 'Join',
            'btn-view-gallery': 'View Gallery',
            'btn-see-more': 'See More Events',
            'footer-copy': '© 2024 Event System. All rights reserved.',
            'footer-support': '📞 Support: 909 018 5242',
            'lang-en': 'English',
            'lang-fa': 'Farsi',
            'lang-ar': 'Arabic',
        },
        'fa': {
            'title': 'سیستم مدیریت رویداد',
            'brand-name': 'سیستم رویداد',
            'nav-home': 'صفحه اصلی',
            'nav-events': 'رویدادها',
            'nav-vendor': 'تأمین‌کنندگان',
            'nav-contact': 'تماس با ما',
            'nav-auth': 'ورود / ثبت نام',
            'nav-buy': 'خرید بلیت',
            'hero-title-1': 'به سیستم مدیریت رویداد خوش آمدید',
            'hero-subtitle-1': 'رویدادهای شگفت‌انگیز اطراف خود را کشف، مدیریت و شرکت کنید.',
            'hero-btn-1': 'جستجوی رویدادها',
            'hero-title-2': 'رویداد خود را میزبانی کنید',
            'hero-subtitle-2': 'رویداد خود را ایجاد، سفارشی و با جهان به اشتراک بگذارید.',
            'hero-btn-2': 'ایجاد رویداد',
            'hero-title-3': 'به کارگاه‌های آموزشی الهام‌بخش بپیوندید',
            'hero-subtitle-3': 'از متخصصان صنعت بیاموزید و مهارت‌های خود را گسترش دهید.',
            'hero-btn-3': 'مشاهده کارگاه‌ها',
            'section-title': 'رویدادهای پیش رو',
            'event-title-1': 'کنفرانس استارت‌آپ‌ها',
            'event-title-2': 'کارگاه طراحی رابط کاربری و تجربه کاربری',
            'event-title-3': 'کنفرانس هوش مصنوعی',
            'event-title-4': 'کنسرت موسیقی پاپ',
            'event-title-5': 'جشنواره بین‌المللی غذا',
            'event-title-6': 'نمایشگاه هنر مدرن',
            'btn-view-details': 'مشاهده جزئیات',
            'btn-register': 'ثبت نام',
            'btn-buy-tickets': 'خرید بلیت',
            'btn-join': 'پیوستن',
            'btn-view-gallery': 'مشاهده گالری',
            'btn-see-more': 'رویدادهای بیشتر',
            'footer-copy': '© ۱۴۰۳ سیستم رویداد. کلیه حقوق محفوظ است.',
            'footer-support': '📞 پشتیبانی: ۹۰۹ ۰۱۸ ۵۲۴۲',
            'lang-en': 'انگلیسی',
            'lang-fa': 'فارسی',
            'lang-ar': 'عربی',
        },
        'ar': {
            'title': 'نظام إدارة الفعاليات',
            'brand-name': 'نظام الفعاليات',
            'nav-home': 'الرئيسية',
            'nav-events': 'الفعاليات',
            'nav-vendor': 'الموردون',
            'nav-contact': 'اتصل بنا',
            'nav-auth': 'تسجيل الدخول / التسجيل',
            'nav-buy': 'شراء التذاكر',
            'hero-title-1': 'أهلاً بكم في نظام إدارة الفعاليات',
            'hero-subtitle-1': 'اكتشف، أدر، وحضر فعاليات مذهلة من حولك.',
            'hero-btn-1': 'استكشاف الفعاليات',
            'hero-title-2': 'استضف فعاليتك الخاصة',
            'hero-subtitle-2': 'أنشئ فعاليتك، خصصها وشاركها مع العالم.',
            'hero-btn-2': 'إنشاء فعالية',
            'hero-title-3': 'انضم إلى ورش عمل ملهمة',
            'hero-subtitle-3': 'تعلم من خبراء الصناعة ووسع مهاراتك.',
            'hero-btn-3': 'مشاهدة ورش العمل',
            'section-title': 'الفعاليات القادمة',
            'event-title-1': 'مؤتمر الشركات الناشئة',
            'event-title-2': 'ورشة عمل تصميم واجهة وتجربة المستخدم',
            'event-title-3': 'مؤتمر الذكاء الاصطناعي',
            'event-title-4': 'حفلة موسيقية بوب',
            'event-title-5': 'مهرجان الطعام الدولي',
            'event-title-6': 'معرض الفن الحديث',
            'btn-view-details': 'عرض التفاصيل',
            'btn-register': 'تسجيل',
            'btn-buy-tickets': 'شراء التذاكر',
            'btn-join': 'انضمام',
            'btn-view-gallery': 'مشاهدة المعرض',
            'btn-see-more': 'المزيد من الفعاليات',
            'footer-copy': '© ٢٠٢٤ نظام الفعاليات. جميع الحقوق محفوظة.',
            'footer-support': '📞 الدعم: ٩٠٩ ٠١٨ ٥٢٤٢',
            'lang-en': 'الإنجليزية',
            'lang-fa': 'الفارسية',
            'lang-ar': 'العربية',
        }
    };

    function setLanguage(lang) {
        const t = translations[lang] || translations['en'];

        // تنظیم زبان و جهت متن
        htmlEl.lang = lang;
        htmlEl.dir = (lang === 'fa' || lang === 'ar') ? 'rtl' : 'ltr';

        // تغییر متن تمام عناصر دارای data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = t[key];
                else if (el.tagName === 'TITLE') document.title = t[key];
                else el.textContent = t[key];
            }
        });

        // آپدیت متن دکمه زبان فعلی
        currentLangEl.textContent = t[`lang-${lang}`] || lang.toUpperCase();
        localStorage.setItem('language', lang);
    }

    // Event listener برای انتخاب زبان
    document.querySelectorAll('.lang-switch').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // مقداردهی اولیه زبان از localStorage
    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
});
const langButtons = document.querySelectorAll('.lang-switch');
langButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        document.querySelector('body').setAttribute('lang', lang);

        // تغییر متن دکمه‌ها و ترجمه
        // اگر از i18n استفاده می‌کنید، تابع ترجمه را صدا بزنید
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const htmlEl = document.documentElement;
    const currentLangEl = document.getElementById('currentLang');

    const translations = {
        'en': {
            'event-date-1': 'Date: 15 Mehr 1403',
            'event-location-1': 'Location: University of Tehran Conference Hall',
            'event-date-2': 'Date: 20 Mehr 1403',
            'event-location-2': 'Location: Sharif Innovation Center',
            'event-date-3': 'Date: 25 Mehr 1403',
            'event-location-3': 'Location: Milad Tower',
            'event-date-4': 'Date: 1 Aban 1403',
            'event-location-4': 'Location: Azadi Stadium',
            'event-date-5': 'Date: 5 Aban 1403',
            'event-location-5': 'Location: Mellat Park',
            'event-date-6': 'Date: 10 Aban 1403',
            'event-location-6': 'Location: Niavaran Cultural Center',
        },
        'fa': {
            'event-date-1': 'تاریخ: ۱۵ مهر ۱۴۰۳',
            'event-location-1': 'مکان: تالار کنفرانس دانشگاه تهران',
            'event-date-2': 'تاریخ: ۲۰ مهر ۱۴۰۳',
            'event-location-2': 'مکان: مرکز نوآوری شریف',
            'event-date-3': 'تاریخ: ۲۵ مهر ۱۴۰۳',
            'event-location-3': 'مکان: برج میلاد',
            'event-date-4': 'تاریخ: ۱ آبان ۱۴۰۳',
            'event-location-4': 'مکان: ورزشگاه آزادی',
            'event-date-5': 'تاریخ: ۵ آبان ۱۴۰۳',
            'event-location-5': 'مکان: پارک ملت',
            'event-date-6': 'تاریخ: ۱۰ آبان ۱۴۰۳',
            'event-location-6': 'مکان: فرهنگسرای نیاوران',
        },
        'ar': {
            'event-date-1': 'التاريخ: ١٥ مهر ١٤٠٣',
            'event-location-1': 'المكان: قاعة المؤتمرات جامعة طهران',
            'event-date-2': 'التاريخ: ٢٠ مهر ١٤٠٣',
            'event-location-2': 'المكان: مركز شريف للابتكار',
            'event-date-3': 'التاريخ: ٢٥ مهر ١٤٠٣',
            'event-location-3': 'المكان: برج ميلاد',
            'event-date-4': 'التاريخ: ١ آبان ١٤٠٣',
            'event-location-4': 'المكان: استاد آزادي',
            'event-date-5': 'التاريخ: ٥ آبان ١٤٠٣',
            'event-location-5': 'المكان: حديقة ملت',
            'event-date-6': 'التاريخ: ١٠ آبان ١٤٠٣',
            'event-location-6': 'المكان: مركز الثقافة نياوران',
        }
    };

    function setLanguage(lang) {
        const t = translations[lang] || translations['en'];
        htmlEl.lang = lang;
        htmlEl.dir = (lang === 'fa' || lang === 'ar') ? 'rtl' : 'ltr';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) el.textContent = t[key];
        });

        currentLangEl.textContent = lang.toUpperCase();
        localStorage.setItem('language', lang);
    }

    document.querySelectorAll('.lang-switch').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
});

// محتوای فایل script.js
document.addEventListener('DOMContentLoaded', function() {
    
    const filterButtons = document.querySelectorAll('.filter-btn');
    const moreEventsContainer = document.getElementById('moreEvents');
    const seeMoreBtn = document.getElementById('seeMoreBtn');
    const allEventCards = document.querySelectorAll('.event-card'); 

    // --- منطق فیلتر رویدادها (حضوری/وبینار) ---
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterType = this.getAttribute('data-filter');

            // مدیریت دکمه فعال
            filterButtons.forEach(btn => {
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline-primary');
            });
            this.classList.remove('btn-outline-primary');
            this.classList.add('btn-primary');
            
            // مخفی کردن کانتینر رویدادهای اضافی در زمان فیلتر
            moreEventsContainer.classList.add('d-none');
            // مخفی کردن دکمه "See More" در حالت فیلتر
            seeMoreBtn.style.display = 'none';

            // نمایش/پنهان کردن رویدادها بر اساس فیلتر
            allEventCards.forEach(card => {
                const eventType = card.getAttribute('data-event-type');
                
                if (filterType === 'all' || eventType === filterType) {
                    // برای نمایش کارت، از 'flex' یا 'block' استفاده می‌کنیم، اما حذف 'd-none' کافیست
                    card.classList.remove('d-none'); 
                } else {
                    card.classList.add('d-none');
                }
            });

            // اگر فیلتر 'all' باشد، دکمه 'See More' را برمی‌گردانیم
            if (filterType === 'all') {
                seeMoreBtn.style.display = 'block';
                // اطمینان از تنظیم متن دکمه به حالت اولیه
                seeMoreBtn.innerHTML = 'See More Events <i class="fas fa-arrow-right ms-2"></i>';
            }
        });
    });

  

    // --- منطق اولیه تغییر زبان (Placeholder) ---
    document.querySelectorAll('.lang-switch').forEach(item => {
        item.addEventListener('click', event => {
            event.preventDefault();
            const lang = event.target.getAttribute('data-lang');
            document.getElementById('currentLang').textContent = event.target.textContent;
            
            // تنظیم جهت RTL برای زبان‌های فارسی و عربی
            document.documentElement.setAttribute('dir', (lang === 'fa' || lang === 'ar') ? 'rtl' : 'ltr');
            document.documentElement.lang = lang;
        });
    });
});