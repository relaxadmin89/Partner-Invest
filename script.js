// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    // Testimonials Data with fixed random likes/dislikes
    const testimonialsData = [
        { id: 1, name: 'Александр Петров', company: 'TechStart Inc.', avatar: 'АП', rating: 5, text: 'Отличная команда профессионалов! Помогли привлечь инвестиции для нашего стартапа в рекордные сроки. Рекомендую!', likes: 247, dislikes: 12 },
        { id: 2, name: 'Елена Смирнова', company: 'Green Energy LLC', avatar: 'ЕС', rating: 5, text: 'Благодаря Revenue-Based Financing смогли масштабировать производство. Условия прозрачные, команда отзывчивая.', likes: 189, dislikes: 8 },
        { id: 3, name: 'Михаил Иванов', company: 'Digital Solutions', avatar: 'МИ', rating: 5, text: 'Профессиональный подход к делу. Быстро провели сделку по выкупу доли у партнёра. Очень доволен!', likes: 312, dislikes: 15 },
        { id: 4, name: 'Ольга Козлова', company: 'FoodTech Group', avatar: 'ОК', rating: 5, text: 'Инвестиция x4 превзошла все ожидания! Получили отличный доход. Спасибо за партнёрство!', likes: 445, dislikes: 23 },
        { id: 5, name: 'Дмитрий Волков', company: 'AutoTech Startup', avatar: 'ДВ', rating: 5, text: 'Работаем уже 2 года. Никаких проблем с выплатами. Честная компания с понятными условиями.', likes: 278, dislikes: 11 },
        { id: 6, name: 'Анна Морозова', company: 'E-commerce Pro', avatar: 'АМ', rating: 5, text: 'Финансирование под контракт помогло выиграть крупный тендер. Быстро, профессионально, удобно!', likes: 156, dislikes: 7 },
        { id: 7, name: 'Сергей Новиков', company: 'MedTech Innovations', avatar: 'СН', rating: 5, text: 'Инвестировали в наш медицинский стартап на ранней стадии. Очень рады такому партнёру!', likes: 203, dislikes: 9 },
        { id: 8, name: 'Наталья Белова', company: 'FinService Corp', avatar: 'НБ', rating: 5, text: 'Выкупили долю у выходящего партнёра. Юридическое сопровождение на высшем уровне.', likes: 167, dislikes: 6 },
        { id: 9, name: 'Игорь Соколов', company: 'LogistiX', avatar: 'ИС', rating: 5, text: 'Оборотный капитал под проект получили за 3 дня. Это рекорд! Спасибо ИнвестПартнёр!', likes: 234, dislikes: 10 },
        { id: 10, name: 'Татьяна Кузнецова', company: 'BeautyTech', avatar: 'ТК', rating: 5, text: 'Инвестиция x4 принесла отличный доход. Выплаты приходят стабильно, как часы.', likes: 389, dislikes: 18 },
        { id: 11, name: 'Роман Захаров', company: 'AgroTech Plus', avatar: 'РЗ', rating: 5, text: 'Помогли расширить сельскохозяйственный бизнес. Грамотный подход к каждому проекту.', likes: 145, dislikes: 5 },
        { id: 12, name: 'Марина Ильина', company: 'EduTech Academy', avatar: 'МИ', rating: 5, text: 'Финансирование для образовательной платформы получили быстро. Команда понимает специфику рынка.', likes: 198, dislikes: 8 },
        { id: 13, name: 'Андрей Фёдоров', company: 'BuildTech Construct', avatar: 'АФ', rating: 5, text: 'Выкупили доль у партнёра без проблем. Все юридические формальности соблюдены.', likes: 176, dislikes: 7 },
        { id: 14, name: 'Екатерина Попова', company: 'FashionTech', avatar: 'ЕП', rating: 5, text: 'Revenue-Based Financing позволил масштабировать онлайн-магазин. Спасибо за поддержку!', likes: 267, dislikes: 12 },
        { id: 15, name: 'Виктор Алексеев', company: 'CyberSec Solutions', avatar: 'ВА', rating: 5, text: 'Инвестировали в наш cybersecurity стартап. Отличное понимание технологического рынка.', likes: 223, dislikes: 9 },
        { id: 16, name: 'Людмила Степанова', company: 'TravelTech Tours', avatar: 'ЛС', rating: 5, text: 'Финансирование под контракт помогло получить крупный туроператорский заказ. Рекомендую!', likes: 134, dislikes: 5 },
        { id: 17, name: 'Павел Григорьев', company: 'SportTech Arena', avatar: 'ПГ', rating: 5, text: 'Инвестиция x4 полностью оправдала ожидания. Профессиональная команда, понятные условия.', likes: 356, dislikes: 16 },
        { id: 18, name: 'Светлана Дмитриева', company: 'ArtTech Gallery', avatar: 'СД', rating: 5, text: 'Помогли профинансировать арт-проект. Тонкое понимание креативного бизнеса.', likes: 112, dislikes: 4 },
        { id: 19, name: 'Тимур Муратов', company: 'CryptoTech Fund', avatar: 'ТМ', rating: 5, text: 'Блокчейн-стартап получил необходимое финансирование. Рады сотрудничеству!', likes: 289, dislikes: 13 },
        { id: 20, name: 'Юлия Власова', company: 'PetTech Vet', avatar: 'ЮВ', rating: 5, text: 'Ветеринарная клиника расширилась благодаря инвестициям. Любим наших партнёров!', likes: 145, dislikes: 6 },
        { id: 21, name: 'Максим Жуков', company: 'SmartHome Systems', avatar: 'МЖ', rating: 5, text: 'Умный дом - умные инвестиции! Привлекли раунд А благодаря ИнвестПартнёр.', likes: 234, dislikes: 10 },
        { id: 22, name: 'Алиса Князева', company: 'EcoFashion', avatar: 'АК', rating: 5, text: 'Экологичный бренд одежды получил зелёное финансирование. Спасибо за поддержку!', likes: 178, dislikes: 7 },
        { id: 23, name: 'Борис Нестеров', company: 'RoboTech Labs', avatar: 'БН', rating: 5, text: 'Робототехнический стартап нашёл инвестора. Профессионализм на высоте!', likes: 267, dislikes: 11 },
        { id: 24, name: 'Вера Соловьёва', company: 'MusicTech Studio', avatar: 'ВС', rating: 5, text: 'Музыкальная платформа получила инвестиции. Команда разбирается в креативной индустрии.', likes: 123, dislikes: 5 },
        { id: 25, name: 'Глеб Романов', company: 'CleanTech Water', avatar: 'ГР', rating: 5, text: 'Технологии очистки воды получили финансирование. Вклад в экологию приносит доход!', likes: 198, dislikes: 8 },
        { id: 26, name: 'Диана Орлова', company: 'WedTech Planner', avatar: 'ДО', rating: 5, text: 'Свадебный бизнес масштабировался благодаря RBF. Спасибо за помощь!', likes: 167, dislikes: 7 },
        { id: 27, name: 'Эдуард Кудрявцев', company: 'DroneTech Aerial', avatar: 'ЭК', rating: 5, text: 'Дроны для бизнеса - наш хит! Инвесторы оценили потенциал.', likes: 234, dislikes: 10 },
        { id: 28, name: 'Зарина Ахметова', company: 'LangTech Learn', avatar: 'ЗА', rating: 5, text: 'Языковая школа получила инвестиции для масштабирования. Отличный результат!', likes: 145, dislikes: 6 },
        { id: 29, name: 'Илья Макаров', company: 'LegalTech Consult', avatar: 'ИМ', rating: 5, text: 'Юридический tech-стартап привлёк инвестиции. Профессиональная команда!', likes: 189, dislikes: 8 },
        { id: 30, name: 'Карина Титова', company: 'FitTech Gym', avatar: 'КТ', rating: 5, text: 'Фитнес-приложение стало успешным проектом. Инвестиция x4 работает!', likes: 312, dislikes: 14 },
        { id: 31, name: 'Леонид Егоров', company: 'RealEstate Tech', avatar: 'ЛЕ', rating: 5, text: 'PropTech стартап получил финансирование. Недвижимость + технологии = успех!', likes: 256, dislikes: 11 },
        { id: 32, name: 'Маргарита Савельева', company: 'FoodDelivery Pro', avatar: 'МС', rating: 5, text: 'Доставка еды масштабировалась в 10 раз! Лучший инвестиционный партнёр.', likes: 378, dislikes: 17 }
    ];
    
    // Render testimonials
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (testimonialsGrid) {
        testimonialsData.forEach(testimonial => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.innerHTML = `
                <div class="testimonial-rating">${'★'.repeat(testimonial.rating)}${'☆'.repeat(5 - testimonial.rating)}</div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">
                    <div class="author-avatar">${testimonial.avatar}</div>
                    <div class="author-info">
                        <strong>${testimonial.name}</strong>
                        <span>${testimonial.company}</span>
                    </div>
                </div>
                <div class="testimonial-actions">
                    <button class="action-btn like-btn" data-id="${testimonial.id}" data-type="like">
                        <span class="action-icon">👍</span>
                        <span class="action-count">${testimonial.likes}</span>
                    </button>
                    <button class="action-btn dislike-btn" data-id="${testimonial.id}" data-type="dislike">
                        <span class="action-icon">👎</span>
                        <span class="action-count">${testimonial.dislikes}</span>
                    </button>
                </div>
            `;
            testimonialsGrid.appendChild(card);
        });
        
        // Like/Dislike functionality
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.dataset.id;
                const type = this.dataset.type;
                const countEl = this.querySelector('.action-count');
                
                // Toggle active state
                if (this.classList.contains('active')) {
                    this.classList.remove('active');
                    countEl.textContent = parseInt(countEl.textContent) - 1;
                } else {
                    // Remove active from sibling
                    this.parentElement.querySelectorAll('.action-btn').forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    countEl.textContent = parseInt(countEl.textContent) + 1;
                }
            });
        });
    }
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
        
        // Create mobile menu overlay
        const overlay = document.createElement('div');
        overlay.className = 'mobile-overlay';
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:999;opacity:0;pointer-events:none;transition:opacity 0.3s;';
        document.body.appendChild(overlay);
        
        overlay.addEventListener('click', function() {
            navMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            overlay.style.opacity = '0';
        });
        
        navMenu.addEventListener('transitionend', function() {
            if (navMenu.classList.contains('active')) {
                overlay.style.opacity = '1';
                overlay.style.pointerEvents = 'auto';
            } else {
                overlay.style.opacity = '0';
                overlay.style.pointerEvents = 'none';
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        });
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 90;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header scroll effect
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', function() {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active', !isActive);
    });
});

// Form Validation and Submission
const applicationForm = document.getElementById('applicationForm');

if (applicationForm) {
    // Phone mask
    const phoneInput = document.getElementById('phone');
    
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(1);
                }
                
                let formatted = '+7';
                if (value.length > 0) {
                    formatted += ' (' + value.substring(0, 3);
                }
                if (value.length > 3) {
                    formatted += ') ' + value.substring(3, 6);
                }
                if (value.length > 6) {
                    formatted += '-' + value.substring(6, 8);
                }
                if (value.length > 8) {
                    formatted += '-' + value.substring(8, 10);
                }
                
                e.target.value = formatted;
            }
        });
    }
    
    // Form validation
    const validateField = function(field) {
        const value = field.value.trim();
        const errorClass = 'error';
        let isValid = true;
        let errorMessage = '';
        
        // Remove existing error
        field.classList.remove(errorClass);
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        if (field.required && !value) {
            isValid = false;
            errorMessage = 'Это поле обязательно для заполнения';
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Введите корректный email';
            }
        } else if (field.type === 'tel' && value) {
            const phoneValue = value.replace(/\D/g, '');
            if (phoneValue.length < 10) {
                isValid = false;
                errorMessage = 'Введите корректный номер телефона';
            }
        } else if (field.tagName.toLowerCase() === 'textarea' && field.required && value.length < 20) {
            isValid = false;
            errorMessage = 'Опишите проект подробнее (минимум 20 символов)';
        }
        
        if (!isValid) {
            field.classList.add(errorClass);
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = errorMessage;
            field.parentNode.appendChild(errorDiv);
        }
        
        return isValid;
    };
    
    // Validate on blur
    const formFields = applicationForm.querySelectorAll('input[required], textarea[required]');
    formFields.forEach(field => {
        field.addEventListener('blur', function() {
            validateField(this);
        });
        
        field.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    // Checkbox validation
    const consentCheckbox = applicationForm.querySelector('input[name="consent"]');
    if (consentCheckbox) {
        consentCheckbox.addEventListener('change', function() {
            if (this.checked) {
                this.parentNode.classList.remove('error');
                const existingError = this.parentNode.querySelector('.error-message');
                if (existingError) {
                    existingError.remove();
                }
            }
        });
    }
    
    // File upload styling
    const fileInput = applicationForm.querySelector('input[type="file"]');
    if (fileInput) {
        fileInput.addEventListener('change', function() {
            const fileName = this.files[0]?.name;
            if (fileName) {
                const fileArea = this.querySelector('.file-upload-area') || this.parentElement.querySelector('.file-upload-area');
                if (fileArea) {
                    fileArea.innerHTML = `
                        <span class="file-icon">✓</span>
                        <span style="color: #10b981; font-weight: 600;">${fileName}</span>
                        <span class="file-hint">Нажмите для изменения</span>
                    `;
                }
            }
        });
    }
    
    // Handle financing type change - show/hide capital input
    const typeSelect = applicationForm.querySelector('select[name="type"]');
    const amountGroup = document.getElementById('amountGroup');
    const amountSelect = applicationForm.querySelector('select[name="amount"]');
    const capitalInput = applicationForm.querySelector('input[name="capitalAmount"]');
    const amountLabel = amountGroup ? amountGroup.querySelector('label') : null;
    
    if (typeSelect && amountGroup && amountSelect && capitalInput && amountLabel) {
        typeSelect.addEventListener('change', function() {
            if (this.value === 'invest4x') {
                // Hide select, show text input, change label
                amountSelect.style.display = 'none';
                capitalInput.style.display = 'block';
                amountLabel.textContent = 'Начальный капитал';
                amountSelect.required = false;
                capitalInput.required = true;
            } else {
                // Show select, hide text input, restore label
                amountSelect.style.display = 'block';
                capitalInput.style.display = 'none';
                amountLabel.textContent = 'Запрашиваемая сумма';
                amountSelect.required = true;
                capitalInput.required = false;
                capitalInput.value = '';
            }
        });
    }
    
    // Form submission with AJAX and fallback
    applicationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isFormValid = true;
        const formData = {};
        
        // Validate all required fields
        formFields.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            } else {
                formData[field.name] = field.value.trim();
            }
        });
        
        // Get additional fields
        const typeSelect = applicationForm.querySelector('select[name="type"]');
        const amountSelect = applicationForm.querySelector('select[name="amount"]');
        const socialInput = applicationForm.querySelector('input[name="social"]');
        if (typeSelect) formData.type = typeSelect.value;
        if (amountSelect) formData.amount = amountSelect.value;
        if (capitalInput && capitalInput.value) formData.capitalAmount = capitalInput.value;
        if (socialInput) formData.social = socialInput.value.trim();
        
        // Validate checkbox
        if (consentCheckbox && !consentCheckbox.checked) {
            isFormValid = false;
            consentCheckbox.parentNode.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = 'Необходимо согласие на обработку персональных данных';
            consentCheckbox.parentNode.appendChild(errorDiv);
        }
        
        if (!isFormValid) {
            // Scroll to first error
            const firstError = applicationForm.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // Send form data via AJAX
        const submitBtn = applicationForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Отправка...</span>';
        submitBtn.disabled = true;
        
        // Create form data for POST
        const postData = new URLSearchParams();
        for (const key in formData) {
            postData.append(key, formData[key]);
        }
        
        fetch('send-mail.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: postData.toString()
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            if (data.success) {
                // Hide form fields, show success
                const formGroups = applicationForm.querySelectorAll('.form-group, .btn-full');
                formGroups.forEach(el => el.style.display = 'none');
                
                const successMessage = document.getElementById('formSuccess');
                if (successMessage) {
                    successMessage.classList.add('show');
                }
            } else {
                throw new Error(data.message || 'Unknown error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            // Fallback: create mailto link
            const emailSubject = encodeURIComponent('Новая заявка с сайта ИнвестПартнёр');
            const emailBody = encodeURIComponent(
                `Новая заявка с сайта:\n\n` +
                `Имя: ${formData.name || 'Не указано'}\n` +
                `Телефон: ${formData.phone || 'Не указано'}\n` +
                `Email: ${formData.email || 'Не указано'}\n` +
                `Telegram/WhatsApp: ${formData.social || 'Не указано'}\n` +
                `Тип финансирования: ${formData.type || 'Не указано'}\n` +
                `Сумма: ${formData.amount || 'Не указано'}\n` +
                `Проект: ${formData.project || 'Не указано'}`
            );
            
            const mailtoLink = `mailto:hsosat45@gmail.com?subject=${emailSubject}&body=${emailBody}`;
            
            // Show fallback message with mailto link
            const formGroups = applicationForm.querySelectorAll('.form-group, .btn-full');
            formGroups.forEach(el => el.style.display = 'none');
            
            const successMessage = document.getElementById('formSuccess');
            if (successMessage) {
                successMessage.innerHTML = `
                    <div class="success-icon">⚠️</div>
                    <h3>Ошибка отправки</h3>
                    <p>Нажмите на ссылку ниже, чтобы отправить заявку:</p>
                    <a href="${mailtoLink}" class="btn btn-primary" style="margin-top: 16px; text-decoration: none; display: inline-block;">📧 Отправить на почту</a>
                `;
                successMessage.classList.add('show');
            }
        });
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe cards and steps
document.querySelectorAll('.solution-card, .advantage-card, .process-step, .testimonial-card, .pricing-card, .about-feature, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString('ru-RU');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString('ru-RU');
        }
    }, 16);
}

// Observe stat numbers for animation
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target.textContent;
            // Extract number from text (handle spaces in numbers like "1 728")
            const numberMatch = target.replace(/\s/g, '').match(/[\d.]+/);
            if (numberMatch) {
                const targetNum = parseFloat(numberMatch[0]);
                animateCounter(entry.target, targetNum);
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

// Add loading state to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        if (this.type === 'submit') return;
        
        // Add ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = 'position:absolute;background:rgba(255,255,255,0.3);border-radius:50%;transform:scale(0);animation:ripple 0.6s linear;pointer-events:none;';
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            top: 72px;
            left: 0;
            right: 0;
            background: var(--white);
            flex-direction: column;
            padding: 24px;
            gap: 16px;
            box-shadow: var(--shadow-lg);
            transform: translateY(-100%);
            opacity: 0;
            transition: var(--transition);
            z-index: 999;
        }
        
        .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
        }
        
        .mobile-overlay.active {
            opacity: 1 !important;
            pointer-events: auto !important;
        }
    }
`;
document.head.appendChild(style);

// Initialize scroll animations
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add loaded class styles
const loadedStyle = document.createElement('style');
loadedStyle.textContent = `
    body {
        opacity: 0;
        transition: opacity 0.3s;
    }
    body.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(loadedStyle);
