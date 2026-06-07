/**
 * EMARET - ماژول منطقی کارگزار املاک لوکس
 * مدیریت لودینگ، انیمیشن‌های اسکرول و کانترهای عددی پرمیوم
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ۱. سیستم پرلوئدر و حذف تدریجی لایه انتظار پس از بارگذاری منابع
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                // راه‌اندازی موتورهای متحرک پس از حذف کامل لودر
                initScrollRevealSystem();
                initDigitalCounters();
            }, 500);
        }, 1000);
    }

    // ۲. مدیریت منوی کشویی موبایل (Mobile Hamburger Drawer)
    const mobileMenuTrigger = document.getElementById('mobileMenuTrigger');
    const navNavigation = document.getElementById('navNavigation');
    
    if (mobileMenuTrigger && navNavigation) {
        mobileMenuTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            navNavigation.classList.toggle('active');
            const toggleIcon = mobileMenuTrigger.querySelector('i');
            if (navNavigation.classList.contains('active')) {
                toggleIcon.className = 'fas fa-xmark';
            } else {
                toggleIcon.className = 'fas fa-bars-staggered';
            }
        });

        // بستن منو با کلیک بر روی فضاهای مرده و بیرونی داک
        document.addEventListener('click', (e) => {
            if (!navNavigation.contains(e.target) && !mobileMenuTrigger.contains(e.target)) {
                navNavigation.classList.remove('active');
                mobileMenuTrigger.querySelector('i').className = 'fas fa-bars-staggered';
            }
        });
    }

    // ۳. بستن خودکار دراور موبایل پس از کلیک روی بخش‌ها جهت بهبود UX
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navNavigation) navNavigation.classList.remove('active');
            if (mobileMenuTrigger) mobileMenuTrigger.querySelector('i').className = 'fas fa-bars-staggered';
        });
    });

    // ۴. سیستم آکاردئون متحرک سوالات متداول (FAQ Accordion Engine)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');

        if (trigger && content) {
            trigger.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // فرمت چندگانه یکپارچه (Single Accordion Wave Open)
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = null;
                });

                if (!isActive) {
                    item.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        }
    });

    // ۵. افکت هوشمند چسبندگی هدر هنگام اسکرول (Sticky Header Scroll Adaptation)
    const mainHeader = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (mainHeader) {
            if (window.scrollY > 60) {
                mainHeader.style.padding = '2px 0';
                mainHeader.style.background = 'rgba(255, 255, 255, 0.96)';
                mainHeader.style.boxShadow = '0 10px 30px rgba(30, 58, 95, 0.05)';
            } else {
                mainHeader.style.padding = '';
                mainHeader.style.background = 'var(--glass-bg)';
                mainHeader.style.boxShadow = 'none';
            }
        }
        
        // همگام‌سازی وضعیت منوهای اکتیو با پیمایش صفحه (ScrollSpy Tracker)
        trackNavigationScrollSpy();
    });

    function trackNavigationScrollSpy() {
        const currentScrollPos = window.scrollY + 140;
        const sections = document.querySelectorAll('section[id]');
        
        sections.forEach(sec => {
            const id = sec.getAttribute('id');
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            
            if (currentScrollPos >= top && currentScrollPos < top + height) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ۶. انیمیشن نمایان شدن تدریجی حین اسکرول (Scroll Reveal Core)
    function initScrollRevealSystem() {
        const revealTargets = document.querySelectorAll('.scroll-reveal');
        
        const executeReveal = () => {
            revealTargets.forEach(target => {
                const elementTop = target.getBoundingClientRect().top;
                const viewportHeight = window.innerHeight;
                if (elementTop < viewportHeight * 0.88) {
                    target.classList.add('revealed');
                }
            });
        };

        window.addEventListener('scroll', executeReveal);
        executeReveal(); // لود اولیه برای پوزیشن هیرو
    }

    // ۷. سیستم افزایش پله‌ای اعداد آماری (Digital Counters Accelerator)
    function initDigitalCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        const delayFrames = 130;

        const animateCounter = (counter) => {
            const targetNum = +counter.getAttribute('data-target');
            const currentNum = +counter.innerText;
            const stepIncrement = targetNum / delayFrames;

            if (currentNum < targetNum) {
                counter.innerText = Math.ceil(currentNum + stepIncrement);
                setTimeout(() => animateCounter(counter), 15);
            } else {
                // قالب‌بندی نمادهای نهایی پس از تکمیل فرآیند شمارش
                if (targetNum === 1450 || targetNum === 320 || targetNum === 980) {
                    counter.innerText = targetNum.toLocaleString('fa-IR') + '+';
                } else if (targetNum === 15) {
                    counter.innerText = targetNum + ' سال';
                } else {
                    counter.innerText = targetNum;
                }
            }
        };

        // مانیتورینگ سکشن آمار با متد پرفورمنس Intersection Observer
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            const sectionObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        statNumbers.forEach(num => animateCounter(num));
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.25 });

            sectionObserver.observe(statsSection);
        }
    }

    // ۸. اعتبارسنجی و ارسال فرم لیدگیری کلاینت
    const leadForm = document.getElementById('leadForm');
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const buyerName = document.getElementById('userName').value;
            const buyerPhone = document.getElementById('userPhone').value;
            
            alert(`جناب ${buyerName}، درخواست پلاتینیوم شما با موفقیت در لایه امنیتی ثبت شد. کارگزار ارشد خط تلفن ${buyerPhone} به زودی با شما تماس خواهند گرفت.`);
            leadForm.reset();
        });
    }
});