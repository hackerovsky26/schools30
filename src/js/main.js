// Импортируем стили
import '../styles/main.scss';

// Импортируем попап
import { initPopup } from './popup';

// Импортируем функцию инициализации дополнительных секций
import { initAdditionalSections } from './sections';

// Дожидаемся загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  // Инициализация попапа
  initPopup();

  // Функция плавной прокрутки к якорям
  initSmoothScrolling();

  // Инициализируем маску телефона для всех полей
  initPhoneMask();

  // Инициализируем кнопку "Наверх"
  initBackToTopButton();

  // Инициализируем дополнительные секции
  initAdditionalSections();

  // Табы для курсов
  const courseTabs = document.querySelectorAll('.courses__tab');
  const coursePanels = document.querySelectorAll('.courses__panel');

  if (courseTabs.length && coursePanels.length) {
    courseTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Удаляем активный класс у всех табов
        courseTabs.forEach(t => t.classList.remove('courses__tab--active'));

        // Добавляем активный класс текущему табу
        tab.classList.add('courses__tab--active');

        // Скрываем все панели
        coursePanels.forEach(panel => panel.classList.remove('courses__panel--active'));

        // Показываем нужную панель
        const targetPanel = document.querySelector(`.courses__panel[data-panel="${tab.dataset.tab}"]`);
        if (targetPanel) {
          targetPanel.classList.add('courses__panel--active');
        }
      });
    });
  }

  // Обработка бизнес-табов
  const businessTabs = document.querySelectorAll('.business__tab');

  if (businessTabs.length) {
    businessTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Убираем активный класс со всех табов
        businessTabs.forEach(t => t.classList.remove('business__tab--active'));

        // Добавляем активный класс текущему табу
        tab.classList.add('business__tab--active');

        // Скрываем все панели
        const panels = document.querySelectorAll('.business__panel');
        panels.forEach(panel => panel.classList.remove('business__panel--active'));

        // Показываем нужную панель
        const targetPanel = document.getElementById(tab.dataset.target);
        if (targetPanel) {
          targetPanel.classList.add('business__panel--active');
        }
      });
    });
  }

  // Валидация формы
  const contactForm = document.querySelector('.callback__form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = contactForm.querySelector('input[placeholder*="Имя"]');
      const phoneInput = contactForm.querySelector('input[placeholder*="Телефон"]');
      const emailInput = contactForm.querySelector('input[placeholder*="E-mail"]');
      const privacyCheckbox = contactForm.querySelector('.form__privacy-checkbox');

      let isValid = true;

      // Проверка имени
      if (nameInput && nameInput.value.trim() === '') {
        showError(nameInput, 'Пожалуйста, введите ваше имя');
        isValid = false;
      } else if (nameInput) {
        hideError(nameInput);
      }

      // Проверка телефона
      if (phoneInput && phoneInput.value.trim() === '') {
        showError(phoneInput, 'Пожалуйста, введите ваш телефон');
        isValid = false;
      } else if (phoneInput) {
        hideError(phoneInput);
      }

      // Проверка email (если заполнен)
      if (emailInput && emailInput.value.trim() !== '' && !isValidEmail(emailInput.value)) {
        showError(emailInput, 'Пожалуйста, введите корректный email');
        isValid = false;
      } else if (emailInput) {
        hideError(emailInput);
      }

      // Проверка согласия
      if (privacyCheckbox && !privacyCheckbox.checked) {
        const privacyLabel = contactForm.querySelector('.form__privacy-label');
        if (privacyLabel) {
          privacyLabel.classList.add('form__privacy-label--error');
        }
        isValid = false;
      } else if (privacyCheckbox) {
        const privacyLabel = contactForm.querySelector('.form__privacy-label');
        if (privacyLabel) {
          privacyLabel.classList.remove('form__privacy-label--error');
        }
      }

      if (isValid) {
        // Имитация отправки формы
        const submitButton = contactForm.querySelector('button[type="submit"]');
        if (submitButton) {
          const originalText = submitButton.textContent;
          submitButton.textContent = 'Отправка...';
          submitButton.disabled = true;

          // Имитация задержки отправки
          setTimeout(() => {
            contactForm.reset();
            submitButton.textContent = 'Отправлено!';

            // Возвращаем исходное состояние кнопки
            setTimeout(() => {
              submitButton.textContent = originalText;
              submitButton.disabled = false;
            }, 2000);

            // Показываем сообщение об успешной отправке
            const successMessage = document.createElement('div');
            successMessage.className = 'form__success';
            successMessage.textContent = 'Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в ближайшее время.';

            contactForm.appendChild(successMessage);

            // Удаляем сообщение через 5 секунд
            setTimeout(() => {
              successMessage.remove();
            }, 5000);
          }, 1500);
        }
      }
    });
  }

  // Функция проверки email
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Функция отображения ошибки
  function showError(input, message) {
    hideError(input); // Сначала удаляем предыдущую ошибку, если есть

    input.classList.add('form__input--error');

    const errorMessage = document.createElement('div');
    errorMessage.className = 'form__error';
    errorMessage.textContent = message;

    input.parentNode.appendChild(errorMessage);
  }

  // Функция скрытия ошибки
  function hideError(input) {
    input.classList.remove('form__input--error');

    const existingError = input.parentNode.querySelector('.form__error');
    if (existingError) {
      existingError.remove();
    }
  }

// JavaScript для слайдера преподавателей
document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('.teachers__grid');
  const prevBtn = document.querySelector('.teachers__arrow--prev');
  const nextBtn = document.querySelector('.teachers__arrow--next');
  
  if (slider && prevBtn && nextBtn) {
    const slides = slider.querySelectorAll('.teacher-card');
    
    if (slides.length === 0) return;
    
    let slideWidth = slides[0].offsetWidth + parseFloat(getComputedStyle(slides[0]).marginRight);
    let visibleSlides = getVisibleSlidesCount();
    let currentIndex = 0;
    let maxIndex = slides.length - visibleSlides;
    
    // Функция для определения количества видимых слайдов
    function getVisibleSlidesCount() {
      const viewportWidth = window.innerWidth;
      
      if (viewportWidth >= 992) {
        return 4; // Десктоп: 4 слайда
      } else if (viewportWidth >= 768) {
        return 3; // Планшет: 3 слайда
      } else if (viewportWidth >= 576) {
        return 2; // Мобильный: 2 слайда
      } else {
        return 1; // Малый мобильный: 1 слайд
      }
    }
    
    // Обновляем размеры при изменении окна
    window.addEventListener('resize', function() {
      slideWidth = slides[0].offsetWidth + parseFloat(getComputedStyle(slides[0]).marginRight);
      visibleSlides = getVisibleSlidesCount();
      maxIndex = Math.max(0, slides.length - visibleSlides);
      
      // Проверяем, не вышли ли за пределы
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
        updateSliderPosition();
      }
    });
    
    // Функция для обновления позиции слайдера
    function updateSliderPosition() {
      slider.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
      
      // Обновляем состояние кнопок
      prevBtn.disabled = currentIndex === 0;
      prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
      
      nextBtn.disabled = currentIndex >= maxIndex;
      nextBtn.style.opacity = currentIndex >= maxIndex ? '0.5' : '1';
    }
    
    // Кнопка "предыдущий"
    prevBtn.addEventListener('click', function() {
      if (currentIndex > 0) {
        currentIndex--;
        updateSliderPosition();
      }
    });
    
    // Кнопка "следующий"
    nextBtn.addEventListener('click', function() {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateSliderPosition();
      }
    });
    
    // Инициализация
    updateSliderPosition();
  }
});

  // Обработка FAQ-блока
  const faqItems = document.querySelectorAll('.faq__item');

  if (faqItems.length) {
    faqItems.forEach(item => {
      const question = item.querySelector('.faq__question');

      if (question) {
        question.addEventListener('click', () => {
          // Если элемент уже активен, то закрываем его
          if (item.classList.contains('active')) {
            item.classList.remove('active');
          } else {
            // Закрываем все открытые вопросы
            faqItems.forEach(faqItem => {
              faqItem.classList.remove('active');
            });

            // Открываем текущий вопрос
            item.classList.add('active');
          }
        });
      }
    });

    // По умолчанию открываем первый вопрос
    if (faqItems[0]) {
      faqItems[0].classList.add('active');
    }
  }

  // Добавляем анимацию при прокрутке для секций
  const animateSections = () => {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
      // Проверяем, видна ли секция в области видимости
      const sectionTop = section.getBoundingClientRect().top;
      const sectionVisible = sectionTop < window.innerHeight - 100;

      if (sectionVisible && !section.classList.contains('fade-in')) {
        section.classList.add('fade-in');

        // Анимируем элементы внутри секции
        const children = section.querySelectorAll('.advantages__item, .course-card, .methodology__step, .stats__item, .why-us__item, .process__step, .faq__item, .business__panel, .summer-card, .partners__item, .teacher-card');

        children.forEach((child, index) => {
          setTimeout(() => {
            child.classList.add('slide-up');
          }, 100 * index); // Увеличиваем задержку для каждого элемента
        });
      }
    });
  };

  // Запускаем анимацию при загрузке и при прокрутке
  animateSections();
  window.addEventListener('scroll', animateSections);

  // Функция инициализации плавной прокрутки
  function initSmoothScrolling() {
    // Находим все ссылки-якоря
    const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])')

    anchorLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();

        // Получаем ID целевого элемента из href
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          // Проверяем, открыто ли мобильное меню
          const mobileMenu = document.querySelector('.header__nav');
          const burgerButton = document.querySelector('.header__burger');

          // Если меню открыто, закрываем его
          if (mobileMenu && mobileMenu.classList.contains('header__nav--active')) {
            mobileMenu.classList.remove('header__nav--active');
            if (burgerButton) {
              burgerButton.classList.remove('header__burger--active');
            }
            document.body.classList.remove('no-scroll');
          }

          // Получаем высоту хедера для корректировки прокрутки
          const headerHeight = document.querySelector('.header') ?
            document.querySelector('.header').offsetHeight : 0;

          // Вычисляем позицию элемента с учетом высоты хедера
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

          // Выполняем плавную прокрутку
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Обновляем URL с хешем
          history.pushState(null, null, targetId);
        }
      });
    });

    // Проверка хеша при загрузке страницы
    if (window.location.hash) {
      setTimeout(() => {
        const targetElement = document.querySelector(window.location.hash);

        if (targetElement) {
          const headerHeight = document.querySelector('.header') ?
            document.querySelector('.header').offsetHeight : 0;

          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }

  // Функция инициализации масок телефона
  function initPhoneMask() {
    // Находим все поля ввода телефона
    const phoneInputs = document.querySelectorAll('input[placeholder*="телефон" i], input[placeholder*="phone" i], input[type="tel"]');

    if (!phoneInputs.length) return;

    phoneInputs.forEach(input => {
      // Устанавливаем плейсхолдер в формате телефона
      input.placeholder = '+7 (___) ___-__-__';

      // Обработчик ввода
      input.addEventListener('input', function(e) {
        // Получаем только цифры из введенного значения
        const value = this.value.replace(/\D+/g, '');

        // Форматируем номер телефона
        let formattedValue = '';

        if (value.length > 0) {
          // Всегда добавляем +7 в начало
          formattedValue = '+7';

          if (value.length > 1) {
            // Добавляем скобку после кода страны
            formattedValue += ' (' + value.substring(1, Math.min(4, value.length));
          }

          if (value.length > 4) {
            // Добавляем закрывающую скобку и первые три цифры номера
            formattedValue += ') ' + value.substring(4, Math.min(7, value.length));
          }

          if (value.length > 7) {
            // Добавляем тире и следующие две цифры
            formattedValue += '-' + value.substring(7, Math.min(9, value.length));
          }

          if (value.length > 9) {
            // Добавляем тире и последние две цифры
            formattedValue += '-' + value.substring(9, Math.min(11, value.length));
          }
        }

        // Устанавливаем отформатированное значение
        this.value = formattedValue;
      });

      // Устанавливаем начальное значение +7 при фокусе, если поле пустое
      input.addEventListener('focus', function() {
        if (!this.value) {
          this.value = '+7 (';
        }
      });

      // Проверяем, что номер телефона заполнен корректно при потере фокуса
      input.addEventListener('blur', function() {
        if (this.value === '+7 (') {
          this.value = '';
        } else {
          // Проверяем, что номер полностью заполнен
          const digitsCount = this.value.replace(/\D+/g, '').length;

          if (digitsCount < 11) {
            // Добавляем класс ошибки, если номер неполный
            this.classList.add('form__input--error');

            // Проверяем, есть ли уже сообщение об ошибке
            const existingError = this.parentNode.querySelector('.form__error');
            if (!existingError) {
              const errorMessage = document.createElement('div');
              errorMessage.className = 'form__error';
              errorMessage.textContent = 'Введите полный номер телефона';
              this.parentNode.appendChild(errorMessage);
            }
          } else {
            // Убираем класс ошибки, если номер полный
            this.classList.remove('form__input--error');

            // Удаляем сообщение об ошибке, если оно есть
            const existingError = this.parentNode.querySelector('.form__error');
            if (existingError) {
              existingError.remove();
            }
          }
        }
      });
    });
  }

  // Функция инициализации кнопки "Наверх"
  function initBackToTopButton() {
    // Создаем кнопку
    const backToTopButton = document.createElement('button');
    backToTopButton.className = 'back-to-top';
    backToTopButton.setAttribute('aria-label', 'Прокрутить наверх');
    backToTopButton.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 3.75L10 16.25" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.375 9.375L10 3.75L15.625 9.375" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    // Добавляем кнопку в body
    // document.body.appendChild(backToTopButton);

    // Функция проверки положения скролла
    function checkScrollPosition() {
      // Показываем кнопку, если прокрутили больше 300px
      if (window.pageYOffset > 300) {
        backToTopButton.classList.add('visible');
      } else {
        backToTopButton.classList.remove('visible');
      }
    }

    // Функция прокрутки наверх
    function scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }

    // Обработчик для кнопки
    backToTopButton.addEventListener('click', scrollToTop);

    // Обработчик прокрутки страницы
    window.addEventListener('scroll', checkScrollPosition);

    // Проверяем начальное положение
    checkScrollPosition();
  }
});

// JavaScript для анимации и интерактивности Hero блока
document.addEventListener('DOMContentLoaded', function() {
  const heroImage = document.querySelector('.hero-modern__img');
  const heroWrapper = document.querySelector('.hero-modern__image-wrapper');
  
  if (heroImage && heroWrapper) {
    // Дополнительный эффект при наведении мыши (поверх базовой анимации)
    heroWrapper.addEventListener('mousemove', function(e) {
      // Останавливаем базовую анимацию при наведении мыши
      heroImage.style.animation = 'none';
      
      const bounds = heroWrapper.getBoundingClientRect();
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;
      
      const centerX = bounds.width / 2;
      const centerY = bounds.height / 2;
      
      const rotateY = (mouseX - centerX) / 15;
      const rotateX = (centerY - mouseY) / 15;
      
      heroImage.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });
    
    // Возврат к базовой анимации при уходе мыши
    heroWrapper.addEventListener('mouseleave', function() {
      heroImage.style.animation = 'gentle-float 8s ease-in-out infinite';
      heroImage.style.transform = '';
    });
  }
  
  // Анимация чисел в блоке статистики
  const statsNumbers = document.querySelectorAll('.hero-modern__stat-number');
  
  if (statsNumbers.length) {
    // Функция проверки видимости элемента
    function isElementInViewport(el) {
      const rect = el.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      );
    }
    
    // Функция анимации числа
    function animateNumber(element) {
      const targetValue = parseInt(element.textContent.replace(/[^0-9]/g, ''));
      let currentValue = 0;
      const duration = 2000; // 2 секунды
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const stepValue = targetValue / totalSteps;
      const suffix = element.textContent.includes('+') ? '+' : 
                    element.textContent.includes('%') ? '%' : '';
      
      const interval = setInterval(() => {
        currentValue += stepValue;
        if (currentValue >= targetValue) {
          currentValue = targetValue;
          clearInterval(interval);
        }
        element.textContent = Math.floor(currentValue) + suffix;
      }, stepTime);
      
      // Отмечаем, что анимация уже запущена
      element.dataset.animated = 'true';
    }
    
    // Функция проверки и запуска анимации
    function checkAndAnimateNumbers() {
      statsNumbers.forEach(number => {
        if (!number.dataset.animated && isElementInViewport(number)) {
          animateNumber(number);
        }
      });
    }
    
    // Запускаем проверку сразу при загрузке
    checkAndAnimateNumbers();
    
    // И при прокрутке страницы
    window.addEventListener('scroll', checkAndAnimateNumbers);
  }
  
  // Плавная параллакс-анимация для декоративных элементов
  window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const heroSection = document.querySelector('.hero-modern');
    
    if (heroSection) {
      const heroHeight = heroSection.offsetHeight;
      const scrollPercentage = Math.min(scrollPosition / heroHeight, 1);
      
      // Параллакс для заголовка и контента
      const content = document.querySelector('.hero-modern__content');
      if (content) {
        content.style.transform = `translateY(${scrollPercentage * 50}px)`;
        // content.style.opacity = 1 - scrollPercentage;
      }
      
      // Параллакс для изображения (движется с другой скоростью)
      const image = document.querySelector('.hero-modern__image');
      if (image) {
        image.style.transform = `translateY(${scrollPercentage * 80}px)`;
        // image.style.opacity = 1 - scrollPercentage;
      }
    }
  });
});

// Функция для работы с фиксированной шапкой
function handleStickyHeader() {
  const header = document.querySelector('.header');
  const headerTop = document.querySelector('.header__top');
  const currentCity = document.querySelector('.header__current-city');
  const miniCityName = document.querySelector('.header__mini-city-name');
  let headerHeight = header.offsetHeight;
  let scrollPosition = window.scrollY;
  let stickyThreshold = headerTop ? headerTop.offsetHeight : 0;
  
  // Функция обновления текущего города в мини-версии
  function updateMiniCity() {
    if (currentCity && miniCityName) {
      miniCityName.textContent = currentCity.textContent;
    }
  }
  
  // Инициализация
  updateMiniCity();
  
  // Обработчик события прокрутки
  function onScroll() {
    scrollPosition = window.scrollY;
    
    // Если прокрутили больше, чем высота верхней части шапки
    if (scrollPosition > stickyThreshold) {
      header.classList.add('header--sticky');
      document.body.style.paddingTop = headerHeight + 'px';
    } else {
      header.classList.remove('header--sticky');
      document.body.style.paddingTop = 0;
    }
  }
  
  // Обработчик изменения размера окна
  function onResize() {
    // Пересчитываем высоту при изменении размера окна
    header.classList.remove('header--sticky');
    document.body.style.paddingTop = 0;
    headerHeight = header.offsetHeight;
    stickyThreshold = headerTop ? headerTop.offsetHeight : 0;
    
    if (scrollPosition > stickyThreshold) {
      header.classList.add('header--sticky');
      document.body.style.paddingTop = headerHeight + 'px';
    }
  }
  
  // Обновление мини-города при смене города
  const cityOptions = document.querySelectorAll('.header__city-option');
  if (cityOptions.length) {
    cityOptions.forEach(option => {
      option.addEventListener('click', updateMiniCity);
    });
  }
  
  // Добавляем обработчики событий
  window.addEventListener('scroll', onScroll);
  window.addEventListener('resize', onResize);
  
  // Вызываем функцию один раз для инициализации
  onResize();
}

// Добавляем функцию в основной скрипт
document.addEventListener('DOMContentLoaded', function() {
  // Существующий код...
  
  // Инициализация фиксированной шапки
  handleStickyHeader();
});

document.addEventListener('DOMContentLoaded', function() {
  const dynamicWordElement = document.getElementById('dynamic-word');
  const words = ['английский', 'китайский'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isEnd = false;

  function type() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
          // Стираем текст
          dynamicWordElement.textContent = currentWord.substring(0, charIndex - 1);
          charIndex--;
      } else {
          // Печатаем текст
          dynamicWordElement.textContent = currentWord.substring(0, charIndex + 1);
          charIndex++;
      }

      // Если закончили печатать слово
      if (!isDeleting && charIndex === currentWord.length) {
          isEnd = true;
          isDeleting = true;
          // Пауза перед началом стирания
          setTimeout(type, 1500);
          return;
      }

      // Если закончили стирать слово
      if (isDeleting && charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          // Небольшая пауза перед печатью следующего слова
          setTimeout(type, 500);
          return;
      }

      // Скорость печатания и стирания текста
      const typingSpeed = isDeleting ? 100 : 150;

      setTimeout(type, isEnd ? 100 : typingSpeed);
      isEnd = false;
  }

  // Запускаем функцию печатания
  setTimeout(type, 1000);
});