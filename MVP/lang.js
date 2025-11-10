const translations = {
  en: {
    home: "HOME",
    events: "EVENTS",
    vendor: "VENDOR",
    contact: "CONTACT",
    welcome: "Welcome to Event Management System",
    description: "Discover, manage, and attend amazing events around you.",
    explore: "Explore Events",
    upcoming: "Upcoming Events",
    seeMore: "See More Events",
    footer: "© 2024 Event System. All rights reserved. | 📞 Support: 909 018 5242"
  },
  fa: {
    home: "خانه",
    events: "رویدادها",
    vendor: "فروشنده",
    contact: "تماس",
    welcome: "به سامانه مدیریت رویداد خوش آمدید",
    description: "رویدادهای شگفت‌انگیز اطراف خود را کشف و مدیریت کنید.",
    explore: "مشاهده رویدادها",
    upcoming: "رویدادهای پیش‌رو",
    seeMore: "مشاهده رویدادهای بیشتر",
    footer: "© ۱۴۰۳ سامانه رویداد. تمامی حقوق محفوظ است. | 📞 پشتیبانی: ۹۰۹۰۱۸۵۲۴۲"
  },
  ar: {
    home: "الرئيسية",
    events: "الفعاليات",
    vendor: "الموردين",
    contact: "اتصل بنا",
    welcome: "مرحبًا بكم في نظام إدارة الفعاليات",
    description: "اكتشف ونظم وشارك في أفضل الفعاليات من حولك.",
    explore: "استكشف الفعاليات",
    upcoming: "الفعاليات القادمة",
    seeMore: "عرض المزيد من الفعاليات",
    footer: "© 2024 نظام الفعاليات. جميع الحقوق محفوظة. | 📞 الدعم: 909 018 5242"
  }
};

// تابع تغییر زبان
function setLanguage(lang) {
  document.querySelector('[data-key="home"]').textContent = translations[lang].home;
  document.querySelector('[data-key="events"]').textContent = translations[lang].events;
  document.querySelector('[data-key="vendor"]').textContent = translations[lang].vendor;
  document.querySelector('[data-key="contact"]').textContent = translations[lang].contact;
  document.querySelector('[data-key="welcome"]').textContent = translations[lang].welcome;
  document.querySelector('[data-key="description"]').textContent = translations[lang].description;
  document.querySelector('[data-key="explore"]').textContent = translations[lang].explore;
  document.querySelector('[data-key="upcoming"]').textContent = translations[lang].upcoming;
  document.querySelector('[data-key="seeMore"]').textContent = translations[lang].seeMore;
  document.querySelector('[data-key="footer"]').textContent = translations[lang].footer;

  // تنظیم جهت متن برای عربی و فارسی
  if (lang === "fa" || lang === "ar") {
    document.body.setAttribute("dir", "rtl");
  } else {
    document.body.setAttribute("dir", "ltr");
  }

  localStorage.setItem("lang", lang);
}

// دکمه‌ها را فعال کن
document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    const lang = btn.getAttribute("data-lang");
    setLanguage(lang);
  });
});

// تنظیم زبان ذخیره‌شده
window.addEventListener("load", () => {
  const savedLang = localStorage.getItem("lang") || "en";
  setLanguage(savedLang);
});
