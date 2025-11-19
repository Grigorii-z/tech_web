// script.js
// Переключение мобильного меню
const nav = document.getElementById('site-nav');
const toggle = document.querySelector('.nav-toggle');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    const target = targetId ? document.querySelector(targetId) : null;
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Простая обработка формы (демо)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

if (form && status) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    if (!name || !email) {
      status.textContent = 'Пожалуйста, заполните обязательные поля.';
      status.style.color = '#b91c1c';
      return;
    }
    status.textContent = 'Спасибо! Сообщение отправлено (демо).';
    status.style.color = '#15803d';
    form.reset();
  });
}

// Слайд-шоу фона для полноэкранного героя
(function initHeroSlideshow() {
  const hero = document.querySelector('.hero-full');
  if (!hero) return;
  const layers = hero.querySelectorAll('.hero-bg');
  if (layers.length < 2) return;
  const imagesAttr = hero.getAttribute('data-images');
  let images = [];
  try { images = imagesAttr ? JSON.parse(imagesAttr) : []; } catch (_) { images = []; }
  if (!images.length) return;

  let current = 0;
  const setBackground = (el, url) => { el.style.backgroundImage = `url('${url}')`; };
  setBackground(layers[0], images[0]);
  setBackground(layers[1], images[1 % images.length]);

  let visible = 0;
  setInterval(() => {
    current = (current + 1) % images.length;
    const nextLayer = layers[1 - visible];
    setBackground(nextLayer, images[current]);
    nextLayer.classList.add('is-visible');
    layers[visible].classList.remove('is-visible');
    visible = 1 - visible;
  }, 5000);
})();

// Автоподгон размера шрифта заголовка с отступами 434px с каждой стороны
(function fitTitle() {
  const title = document.querySelector('.company-title');
  if (!title) return;
  const sideMargin = 434; // px - отступ с каждой стороны
  const maxFont = 1000; // px - увеличенное ограничение безопасности
  const minFont = 100;  // px

  const measure = () => {
    const availableWidth = window.innerWidth - (sideMargin * 2);
    if (availableWidth <= 0) return;
    
    let lo = minFont, hi = maxFont, best = minFont;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      title.style.fontSize = mid + 'px';
      const w = title.scrollWidth;
      if (w <= availableWidth) { best = mid; lo = mid + 1; } else { hi = mid - 1; }
    }
    title.style.fontSize = best + 'px';
    title.style.lineHeight = '1';
  };

  const ro = new ResizeObserver(measure);
  ro.observe(title);
  window.addEventListener('load', measure);
  window.addEventListener('resize', measure);
})();

// Функция отправки заявки на почту через EmailJS
function sendApplication(data) {
  return new Promise((resolve, reject) => {
    console.log('Вызывается sendApplication с данными:', data);
    
    // Проверяем, доступен ли EmailJS
    if (typeof emailjs === 'undefined') {
      console.error('EmailJS не загружен');
      reject(new Error('EmailJS не загружен'));
      return;
    }
    
    console.log('EmailJS загружен, отправляем через EmailJS');
    console.log('Используем Public Key: NlPgKWl8EbJd4bA5L');
    console.log('Версия файла: v=4&t=123456');

    // Подготавливаем данные для отправки
    const templateParams = {
      vacancy: data.vacancy,
      lastname: data.lastname,
      firstname: data.firstname,
      phone: data.phone,
      email: data.email || 'не указан',
      message: data.message || 'не указано',
      date: new Date().toLocaleString('ru-RU')
    };

    console.log('Отправляем данные:', templateParams);

    // Отправляем через EmailJS
    emailjs.send('service_4hvcdvc', 'template_gicp3ao', templateParams, 'NlPgKWl8EbJd4bA5L')
    .then((response) => {
      console.log('Email отправлен успешно:', response);
      resolve();
    })
    .catch((error) => {
      console.error('Ошибка отправки EmailJS:', error);
      console.error('Детали ошибки:', error.text || error.message);
      reject(error);
    });
  });
}

// Модальное окно отклика на вакансию (демо)
(function initApplyModal() {
  const modal = document.getElementById('apply-modal');
  if (!modal) return;
  const vacancySpan = document.getElementById('apply-vacancy');
  const vacancyInput = document.getElementById('apply-vacancy-input');
  const status = document.getElementById('apply-status');
  const form = document.getElementById('apply-form');
  const inputLastname = document.getElementById('apply-lastname');
  const inputFirstname = document.getElementById('apply-firstname');
  const inputPhone = document.getElementById('apply-phone');
  const inputEmail = document.getElementById('apply-email');
  const inputMessage = document.getElementById('apply-message');

  const open = (title) => {
    if (vacancySpan) vacancySpan.textContent = title;
    if (vacancyInput) vacancyInput.value = title;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  };
  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (status) status.textContent = '';
    if (form) form.reset();
  };

  document.querySelectorAll('.apply-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const title = btn.getAttribute('data-vacancy') || 'Вакансия';
      console.log('Кнопка отклика в карточке нажата для:', title);
      open(title);
    });
  });

  modal.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLElement && target.dataset.close === 'true') {
      close();
    }
  });

  if (form && status) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lastname = (inputLastname?.value || '').trim();
      const firstname = (inputFirstname?.value || '').trim();
      const phone = (inputPhone?.value || '').trim();
      const email = (inputEmail?.value || '').trim();
      const message = (inputMessage?.value || '').trim();
      const vacancy = (vacancyInput?.value || '').trim();
      
      if (!lastname || !firstname || !phone) {
        status.textContent = 'Пожалуйста, заполните Фамилию, Имя и номер телефона.';
        status.className = 'form-status error';
        return;
      }
      
      // Показываем загрузку
      status.textContent = 'Отправляем отклик...';
      status.className = 'form-status loading';
      
      // Отправляем данные на почту
      sendApplication({
        vacancy: vacancy,
        lastname: lastname,
        firstname: firstname,
        phone: phone,
        email: email,
        message: message
      }).then(() => {
        status.textContent = 'Спасибо! Ваш отклик отправлен.';
        status.className = 'form-status success';
        setTimeout(close, 2000);
      }).catch((error) => {
        console.error('Ошибка отправки:', error);
        status.textContent = 'Ошибка отправки. Попробуйте еще раз или свяжитесь с нами по телефону.';
        status.className = 'form-status error';
      });
    });
  }
})();

// Система анимаций при прокрутке
(function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  
  if (!animatedElements.length) return;

  // Функция для проверки видимости элемента
  const isElementInViewport = (el) => {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    // Элемент считается видимым, когда его верхняя часть находится в области видимости
    return rect.top <= windowHeight * 0.8;
  };

  // Функция для активации анимации
  const activateAnimation = (el) => {
    // Просто добавляем класс animated, CSS сам активирует анимацию
    el.classList.add('animated');
  };

  // Функция для обработки прокрутки
  const handleScroll = () => {
    animatedElements.forEach((el) => {
      if (isElementInViewport(el) && !el.classList.contains('animated')) {
        activateAnimation(el);
        el.classList.add('animated');
      }
    });
  };

  // Обработчики событий
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('load', handleScroll);
  window.addEventListener('resize', handleScroll);
  
  // Первоначальная проверка для элементов, уже находящихся в области видимости
  handleScroll();
})();

// Модальное окно описания вакансии
(function initDescriptionModal() {
  const modal = document.getElementById('description-modal');
  if (!modal) return;
  
  const image = document.getElementById('description-image');
  const title = document.getElementById('description-title');
  const salary = document.getElementById('description-salary');
  const schedule = document.getElementById('description-schedule');
  const text = document.getElementById('description-text');

  const open = (data) => {
    if (image) image.src = data.image;
    if (title) title.textContent = data.vacancy;
    if (salary) salary.textContent = data.salary;
    if (schedule) schedule.textContent = data.schedule;
    if (text) text.innerHTML = data.description;
    
    // Сохраняем название вакансии для кнопки отклика
    modal.setAttribute('data-current-vacancy', data.vacancy);
    console.log('Сохранена вакансия для отклика:', data.vacancy); // Отладочная информация
    
    // Перепривязываем обработчик кнопки отклика
    const descriptionApplyBtn = document.getElementById('description-apply-btn');
    if (descriptionApplyBtn) {
      console.log('Перепривязываем обработчик кнопки отклика');
      descriptionApplyBtn.removeEventListener('click', window.handleDescriptionApplyClick);
      descriptionApplyBtn.addEventListener('click', window.handleDescriptionApplyClick);
    }
    
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    
    // Убираем активный класс у всех триггеров и карточек при закрытии
    document.querySelectorAll('.description-trigger').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.vacancy-card').forEach(c => c.classList.remove('active'));
  };

  // Обработчики для кнопок описания
  document.querySelectorAll('.description-trigger').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation(); // Предотвращаем всплытие события
      
      // Убираем активный класс у всех триггеров и карточек
      document.querySelectorAll('.description-trigger').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.vacancy-card').forEach(c => c.classList.remove('active'));
      
      // Добавляем активный класс к текущему триггеру
      trigger.classList.add('active');
      
      const vacancyItem = trigger.closest('.vacancy-item');
      const data = {
        vacancy: vacancyItem.getAttribute('data-vacancy') || 'Вакансия',
        salary: vacancyItem.getAttribute('data-salary') || '',
        schedule: vacancyItem.getAttribute('data-schedule') || '',
        image: vacancyItem.getAttribute('data-image') || '',
        description: vacancyItem.getAttribute('data-description') || 'Описание вакансии'
      };
      open(data);
    });
  });

  // Обработчики для карточек вакансий
  document.querySelectorAll('.vacancy-card').forEach((card) => {
    card.addEventListener('click', () => {
      // Убираем активный класс у всех триггеров и карточек
      document.querySelectorAll('.description-trigger').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.vacancy-card').forEach(c => c.classList.remove('active'));
      
      // Добавляем активный класс к текущей карточке
      card.classList.add('active');
      
      const vacancyItem = card.closest('.vacancy-item');
      const data = {
        vacancy: vacancyItem.getAttribute('data-vacancy') || 'Вакансия',
        salary: vacancyItem.getAttribute('data-salary') || '',
        schedule: vacancyItem.getAttribute('data-schedule') || '',
        image: vacancyItem.getAttribute('data-image') || '',
        description: vacancyItem.getAttribute('data-description') || 'Описание вакансии'
      };
      open(data);
    });
  });

  // Закрытие по клику на backdrop или кнопку закрытия
  modal.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLElement && target.dataset.close === 'true') {
      close();
    }
  });

  // Дополнительный обработчик для кнопки закрытия
  const closeButton = modal.querySelector('.modal-close');
  if (closeButton) {
    closeButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      close();
    });
  }

  // Закрытие по клавише Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      close();
    }
  });

  // Обработчик для кнопки отклика в описании
  document.addEventListener('click', function(e) {
    // Проверяем разные варианты кнопки
    if (e.target && (
      e.target.id === 'description-apply-btn' || 
      e.target.classList.contains('description-apply-btn') ||
      (e.target.tagName === 'BUTTON' && e.target.textContent.includes('Откликнуться'))
    )) {
      e.preventDefault();
      e.stopPropagation();
      
      // Получаем название вакансии из модального окна описания
      const descriptionModal = document.getElementById('description-modal');
      const currentVacancy = descriptionModal ? descriptionModal.getAttribute('data-current-vacancy') : null;
      
      if (currentVacancy) {
        // Убираем фокус с кнопки перед закрытием модального окна
        e.target.blur();
        
        // Закрываем модальное окно описания
        if (descriptionModal) {
          descriptionModal.classList.remove('is-open');
          descriptionModal.setAttribute('aria-hidden', 'true');
        }
        
        // Открываем модальное окно отклика напрямую
        setTimeout(() => {
          const applyModal = document.getElementById('apply-modal');
          const applyVacancySpan = document.getElementById('apply-vacancy');
          const applyVacancyInput = document.getElementById('apply-vacancy-input');
          
          if (applyModal && applyVacancySpan && applyVacancyInput) {
            applyVacancySpan.textContent = currentVacancy;
            applyVacancyInput.value = currentVacancy;
            applyModal.classList.add('is-open');
            applyModal.setAttribute('aria-hidden', 'false');
          }
        }, 300);
      }
    }
  });

  // Глобальная функция для обработки клика по кнопке отклика в описании
  window.handleDescriptionApplyClick = function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('Кнопка отклика в описании нажата!');
    
    const descriptionModal = document.getElementById('description-modal');
    const currentVacancy = descriptionModal ? descriptionModal.getAttribute('data-current-vacancy') : null;
    
    console.log('Название вакансии:', currentVacancy);
    
    if (currentVacancy) {
      // Убираем фокус с кнопки перед закрытием модального окна
      e.target.blur();
      
      // Закрываем модальное окно описания
      if (descriptionModal) {
        descriptionModal.classList.remove('is-open');
        descriptionModal.setAttribute('aria-hidden', 'true');
      }
      
      // Открываем модальное окно отклика
      setTimeout(() => {
        const applyModal = document.getElementById('apply-modal');
        const applyVacancySpan = document.getElementById('apply-vacancy');
        const applyVacancyInput = document.getElementById('apply-vacancy-input');
        
        console.log('applyModal:', !!applyModal);
        console.log('applyVacancySpan:', !!applyVacancySpan);
        console.log('applyVacancyInput:', !!applyVacancyInput);
        
        if (applyModal && applyVacancySpan && applyVacancyInput) {
          applyVacancySpan.textContent = currentVacancy;
          applyVacancyInput.value = currentVacancy;
          applyModal.classList.add('is-open');
          applyModal.setAttribute('aria-hidden', 'false');
          console.log('Модальное окно отклика открыто для:', currentVacancy);
        } else {
          console.log('Ошибка: не найдены элементы модального окна отклика');
          console.log('applyModal найден:', !!applyModal);
          console.log('applyVacancySpan найден:', !!applyVacancySpan);
          console.log('applyVacancyInput найден:', !!applyVacancyInput);
        }
      }, 300);
    } else {
      console.log('Нет данных о вакансии');
    }
  };

  // Привязываем обработчик к кнопке отклика в описании сразу
  function initDescriptionApplyButton() {
    const descriptionApplyBtn = document.getElementById('description-apply-btn');
    if (descriptionApplyBtn) {
      console.log('Кнопка description-apply-btn найдена, привязываем обработчик');
      
      // Удаляем старые обработчики если есть
      descriptionApplyBtn.removeEventListener('click', window.handleDescriptionApplyClick);
      
      // Привязываем новый обработчик
      descriptionApplyBtn.addEventListener('click', window.handleDescriptionApplyClick);
    } else {
      console.log('Кнопка description-apply-btn не найдена, повторяем через 100мс');
      setTimeout(initDescriptionApplyButton, 100);
    }
  }
  
  // Запускаем инициализацию
  initDescriptionApplyButton();
})();

// Языковой переключатель
(function initLanguageSwitcher() {
  const languageToggle = document.querySelector('.language-toggle');
  const currentLang = document.querySelector('.current-lang');
  const langOptions = document.querySelectorAll('.lang-option');
  
  if (!languageToggle || !currentLang || !langOptions.length) return;

  // Переводы для разных языков
  const translations = {
    ru: {
      'nav-partners': 'Партнеры',
      'nav-vacancies': 'Вакансии',
      'nav-office': 'Офис',
      'nav-contacts': 'Контакты',
      'company-title': 'ООО ТЕХНОЛОГИЯ СЕРВИС',
      'slogan': 'Наша компания более 20 лет на рынке аутсорсинговых услуг',
      'partners-title': 'Наши партнеры',
      'vacancies-title': 'Актуальные вакансии',
      'office-title': 'Как нас найти',
      'contacts-title': 'Связаться с нами',
      'phone': 'Телефон',
      'email': 'Email',
      'address': 'Адрес',
      'apply-btn': 'Откликнуться',
      'description': 'Описание',
      'salary': 'Зарплата',
      'schedule': 'График',
      'vacancy-description': 'Описание вакансии:',
      'footer': 'Сайт ООО Технологии Сервис. Все права защищены.',
      'apply-title-prefix': 'Отклик на вакансию: ',
      'lastname': 'Фамилия',
      'firstname': 'Имя',
      'phone-number': 'Номер телефона',
      'email': 'Email (необязательно)',
      'message': 'Сообщение (необязательно)',
      'submit-application': 'Отправить отклик',
      'severstal-desc': 'Ведущая металлургическая компания России',
      'ame-desc': 'Инновационные технологические решения'
    },
    tg: {
      'nav-partners': 'Шарикони',
      'nav-vacancies': 'Вакансияҳо',
      'nav-office': 'Офис',
      'nav-contacts': 'Тамос',
      'company-title': 'ООО ТЕХНОЛОГИЯ СЕРВИС',
      'slogan': 'Ширкати мо зиёда аз 20 сол дар бозори хизматрасониҳои аутсорсинг',
      'partners-title': 'Шарикони мо',
      'vacancies-title': 'Вакансияҳои ҷорӣ',
      'office-title': 'Чӣ тавр мо пайдо кунем',
      'contacts-title': 'Бо мо тамос гиред',
      'phone': 'Телефон',
      'email': 'Email',
      'address': 'Суроға',
      'apply-btn': 'Ариза',
      'description': 'Тавсиф',
      'salary': 'Маош',
      'schedule': 'Ҷадвал',
      'vacancy-description': 'Тавсифи вакансия:',
      'footer': 'Сайт ООО Технологии Сервис. Ҳама ҳуқуқҳо ҳифз шудаанд.',
      'apply-title-prefix': 'Ариза ба вакансия: ',
      'lastname': 'Насаб',
      'firstname': 'Ном',
      'phone-number': 'Рақами телефон',
      'email': 'Email (ихтиёрӣ)',
      'message': 'Паём (ихтиёрӣ)',
      'submit-application': 'Ариза фиристед',
      'severstal-desc': 'Пешсафи ширкати металлургии Русия',
      'ame-desc': 'Навоварӣ дар ҳалли технологӣ'
    },
    uz: {
      'nav-partners': 'Hamkorlar',
      'nav-vacancies': 'Vakansiyalar',
      'nav-office': 'Ofis',
      'nav-contacts': 'Aloqa',
      'company-title': 'ООО ТЕХНОЛОГИЯ СЕРВИС',
      'slogan': 'Bizning kompaniya aутсорсинг xizmatlari bozorida 20 yildan ko\'proq',
      'partners-title': 'Bizning hamkorlar',
      'vacancies-title': 'Joriy vakansiyalar',
      'office-title': 'Bizni qanday topish mumkin',
      'contacts-title': 'Biz bilan bog\'laning',
      'phone': 'Telefon',
      'email': 'Email',
      'address': 'Manzil',
      'apply-btn': 'Ariza berish',
      'description': 'Tavsif',
      'salary': 'Maosh',
      'schedule': 'Jadval',
      'vacancy-description': 'Vakansiya tavsifi:',
      'footer': 'Сайт ООО Технологии Сервис. Barcha huquqlar himoyalangan.',
      'apply-title-prefix': 'Vakansiyaga ariza: ',
      'lastname': 'Familiya',
      'firstname': 'Ism',
      'phone-number': 'Telefon raqami',
      'email': 'Email (ixtiyoriy)',
      'message': 'Xabar (ixtiyoriy)',
      'submit-application': 'Arizani yuborish',
      'severstal-desc': 'Rossiyaning yetakchi metallurgiya kompaniyasi',
      'ame-desc': 'Innovatsion texnologik yechimlar'
    }
  };

  // Функция для применения переводов
  function applyTranslations(lang) {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
      const key = element.getAttribute('data-translate');
      if (translations[lang] && translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });
    
    // Обновляем описания вакансий
    updateVacancyDescriptions(lang);
  }

  // Функция для обновления описаний вакансий
  function updateVacancyDescriptions(lang) {
    const vacancyItems = document.querySelectorAll('.vacancy-item');
    vacancyItems.forEach(item => {
      const descriptionAttr = `data-description-${lang}`;
      const description = item.getAttribute(descriptionAttr);
      if (description) {
        item.setAttribute('data-description', description);
      }
      
      // Обновляем атрибут data-vacancy для кнопок отклика
      const vacancyName = item.getAttribute('data-vacancy');
      const applyButtons = item.querySelectorAll('.apply-btn, .description-apply-btn');
      applyButtons.forEach(button => {
        button.setAttribute('data-vacancy', vacancyName);
      });
    });
  }

  // Сокращения языков на соответствующих языках
  const languageCodes = {
    ru: 'РУ',
    tg: 'ТҶ',
    uz: 'УЗ'
  };

  // Обработчики для переключения языков
  langOptions.forEach(option => {
    option.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = option.getAttribute('data-lang');
      
      // Обновляем текущий язык с правильным сокращением
      currentLang.textContent = languageCodes[lang] || lang.toUpperCase();
      
      // Применяем переводы
      applyTranslations(lang);
      
      // Сохраняем выбранный язык
      localStorage.setItem('selectedLanguage', lang);
      
      // Скрываем выпадающее меню временно
      const dropdown = document.querySelector('.language-dropdown');
      if (dropdown) {
        dropdown.classList.add('force-hide');
        
        // Убираем класс через небольшую задержку, чтобы анимация закрытия завершилась
        setTimeout(() => {
          dropdown.classList.remove('force-hide');
        }, 300);
      }
    });
  });

  // Закрытие выпадающего меню при клике вне его
  document.addEventListener('click', (e) => {
    const dropdown = document.querySelector('.language-dropdown');
    const toggle = document.querySelector('.language-toggle');
    
    if (dropdown && toggle && !toggle.contains(e.target)) {
      dropdown.classList.add('force-hide');
      
      // Убираем класс через небольшую задержку
      setTimeout(() => {
        dropdown.classList.remove('force-hide');
      }, 300);
    }
  });

  // Загружаем сохраненный язык при загрузке страницы
  const savedLang = localStorage.getItem('selectedLanguage') || 'ru';
  currentLang.textContent = languageCodes[savedLang] || savedLang.toUpperCase();
  applyTranslations(savedLang);
})();