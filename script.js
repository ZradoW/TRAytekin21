// ==================== DOMContentLoaded ====================
// Bu bir örnek restoran sitesidir. Gerçek bir işletme değildir.
document.addEventListener('DOMContentLoaded', function() {
    // Menü filtreleme işlevselliği
    initMenuFilter();
    
    // Form gönderimleri
    initForms();
    
    // Smooth scrolling
    initSmoothScrolling();
    
    // Header scroll efekti
    initHeaderScrollEffect();
});

// ==================== Menü Filtreleme ====================
function initMenuFilter() {
    const menuTabs = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Aktif sınıfı kaldır
            menuTabs.forEach(t => t.classList.remove('active'));
            
            // Tıklanan tab'a aktif sınıf ekle
            tab.classList.add('active');
            
            const category = tab.getAttribute('data-category');
            
            // Menü öğelerini filtrele
            menuItems.forEach(item => {
                if (category === 'tum' || item.getAttribute('data-category') === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ==================== Form İşlemleri ====================
function initForms() {
    // Rezervasyon formu
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Form verilerini al
            const formData = new FormData(this);
            const formObject = {};
            
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Basit doğrulama
            if (validateBookingForm(formObject)) {
                // Burada gerçek gönderim işlemi yapılabilir
                // Örnek: fetch API ile sunucuya gönderme
                
                alert('Rezervasyon talebiniz alınmıştır. En kısa sürede sizinle iletişime geçeceğiz.');
                this.reset();
            }
        });
    }
    
    // İletişim formu
    const contactForms = document.querySelectorAll('form:not(#bookingForm)');
    contactForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basit doğrulama
            const inputs = this.querySelectorAll('input, textarea');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#e74c3c';
                } else {
                    input.style.borderColor = '#eee';
                }
            });
            
            if (isValid) {
                alert('Mesajınız başarıyla gönderilmiştir. En kısa sürede dönüş yapılacaktır.');
                this.reset();
            } else {
                alert('Lütfen tüm alanları doldurunuz.');
            }
        });
    });
}

// ==================== Form Doğrulama ====================
function validateBookingForm(data) {
    const requiredFields = ['name', 'email', 'phone', 'date', 'time', 'guests'];
    let isValid = true;
    
    // Temel doğrulama
    if (!data.name || !data.email || !data.phone || !data.date || !data.time || !data.guests) {
        isValid = false;
        alert('Lütfen tüm zorunlu alanları doldurunuz.');
        return false;
    }
    
    // Email doğrulama
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        alert('Geçerli bir email adresi giriniz.');
        return false;
    }
    
    // Telefon doğrulama (basit)
    const phoneRegex = /^[0-9+\s()\-]{10,20}$/;
    if (!phoneRegex.test(data.phone)) {
        alert('Geçerli bir telefon numarası giriniz.');
        return false;
    }
    
    // Tarih doğrulama
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        alert('Geçmiş tarihli rezervasyon yapılamaz.');
        return false;
    }
    
    return isValid;
}

// ==================== Smooth Scrolling ====================
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== Header Scroll Efekti ====================
function initHeaderScrollEffect() {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ==================== Dinamik Yıl ====================
function setCurrentYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

// ==================== Galeri Lightbox ====================
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item img');
    
    galleryItems.forEach(img => {
        img.addEventListener('click', function() {
            // Basit lightbox efekti (gerçek uygulamada daha gelişmiş olabilir)
            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
            overlay.style.display = 'flex';
            overlay.style.justifyContent = 'center';
            overlay.style.alignItems = 'center';
            overlay.style.zIndex = '9999';
            overlay.style.cursor = 'pointer';
            
            const largeImg = document.createElement('img');
            largeImg.src = this.src;
            largeImg.style.maxWidth = '90%';
            largeImg.style.maxHeight = '90%';
            largeImg.style.borderRadius = '10px';
            
            overlay.appendChild(largeImg);
            document.body.appendChild(overlay);
            
            overlay.addEventListener('click', function() {
                document.body.removeChild(overlay);
            });
        });
    });
}

// ==================== Animasyonlar ====================
function initAnimations() {
    // Intersection Observer ile animasyonlar
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Animasyon uygulanacak elementler
    const animatedElements = document.querySelectorAll('.about, .menu, .reservation, .gallery, .contact');
    animatedElements.forEach(el => observer.observe(el));
}

// ==================== Sayfa Yüklendiğinde Çalışacaklar ====================
window.addEventListener('load', function() {
    setCurrentYear();
    initGalleryLightbox();
    initAnimations();
    
    // Loader gizleme (varsa)
    const loader = document.querySelector('.loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }, 500);
    }
});

// ==================== Mobil Menü ====================
function initMobileMenu() {
    const mobileMenuButton = document.createElement('div');
    mobileMenuButton.innerHTML = '☰';
    mobileMenuButton.style.cssText = `
        display: none;
        font-size: 24px;
        cursor: pointer;
        position: absolute;
        right: 20px;
        top: 20px;
        z-index: 1001;
    `;
    
    document.body.appendChild(mobileMenuButton);
    
    // Mobil menü göster/gizle
    mobileMenuButton.addEventListener('click', function() {
        const nav = document.querySelector('nav');
        nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    });
    
    // Responsive kontrol
    function checkMobile() {
        if (window.innerWidth <= 768) {
            mobileMenuButton.style.display = 'block';
            document.querySelector('nav').style.display = 'none';
        } else {
            mobileMenuButton.style.display = 'none';
            document.querySelector('nav').style.display = 'block';
        }
    }
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
}