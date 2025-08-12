// Импортируем стили
import '../styles/main.scss';

// Импортируем попап
import { initPopup } from './popup';

// Дожидаемся загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  // Инициализация попапа
  initPopup();

  // Мобильное меню
  const burgerButton = document.querySelector('.header__burger');
  const mobileMenu = document.querySelector('.header__nav');

  if (burgerButton && mobileMenu) {
    burgerButton.addEventListener('click', () => {
      burgerButton.classList.toggle('header__burger--active');
      mobileMenu.classList.toggle('header__nav--active');
      document.body.classList.toggle('no-scroll');
    });
  }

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
        const children = section.querySelectorAll('.advantages__item, .course-card, .methodology__step, .stats__item, .why-us__item, .process__step, .faq__item, .summer-card, .business__panel, .partners__item');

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
});
