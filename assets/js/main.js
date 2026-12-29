(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var I18N = {
    ru: {
      pageTitle: 'KEN — мебельный цех в Астане',
      pageDesc: 'Ken — мебельный цех в Астане, ул. Шары Жиенкуловой, 18/7. Мебель на заказ: кухни, шкафы, гардеробные. Instagram @mebelken.',
      skip: 'Перейти к содержимому',
      brandSub: 'мебельный цех',
      navWorks: 'Работы',
      navMaterials: 'Направления',
      navProcess: 'Этапы',
      navAddress: 'Адрес',
      navContact: 'Контакты',
      headerCta: 'Написать',
      heroEyebrow: 'Мебельный цех · Астана',
      heroTitleA: 'Мебель на заказ',
      heroTitleB: 'из собственного цеха',
      heroLead: 'Кухни, шкафы, гардеробные и мебель для ванной. Шары Жиенкуловой, 18/7 · Байконырский район.',
      chipExp: 'лет опыта', chipTerm: 'дней срок', chipMeasure: 'выезд замерщика',
      heroCta: 'Написать в WhatsApp',
      heroSecondary: 'Смотреть работы',
      factRatingLabel: 'Рейтинг',
      factRatingValue: '/ 64 оценки',
      factHoursLabel: 'Приём',
      factHoursValue: 'с 10:00, по записи',
      factPhoneLabel: 'Телефон',
      photoSource: 'Фото из Instagram',
      stampLabel: '2ГИС · 64 оценки',
      scrollHint: 'Листайте',
      tick1: 'Кухни', tick2: 'Шкафы', tick3: 'Гардеробные',
      tick4: 'МДФ плёнка', tick5: 'МДФ краска', tick6: 'Искусственный камень',
      statExp: 'лет опыта · @mebelken',
      statTerm: 'дней изготовление · @mebelken',
      statMeasure: 'выезд замерщика · @mebelken',
      statRating: '/ 64 оценки · 2ГИС',
      sectionWorksLabel: 'Работы',
      worksTitle: 'Из профиля Instagram',
      worksNote: 'Фотографии из @mebelken. Нажмите, чтобы рассмотреть.',
      worksQuote: '«Мебель на заказ в Астане»',
      worksFooterText: 'Больше фотографий и публикаций в профиле Instagram',
      worksFooterBtn: 'Открыть профиль',
      tagTumba: 'Тумба · шкаф', tagKitchen: 'Кухня · шкаф',
      sectionMaterialsLabel: 'Направления и материалы',
      materialsTitle: 'Что делаем и из чего',
      materialsNote: 'По данным профиля @mebelken. Выберите направление — перейдём к заявке.',
      directionsLabel: 'Направления',
      directionsNote: '«Разнообразный дизайн» — из описания профиля @mebelken',
      swatchesLabel: 'Материалы',
      swatchesNote: 'Образцы цветов и фактур — декоративная иллюстрация, не каталог материалов.',
      zhkLabel: 'Упоминания в постах',
      zhkNote: 'ЖК из публикаций @mebelken; к конкретным фото выше не привязаны',
      sectionProcessLabel: 'Этапы',
      processTitle: 'От замера до установки',
      processLead: 'Условия и материалы из профиля @mebelken.',
      mat1: 'МДФ плёнка', mat2: 'МДФ краска', mat3: 'Искусственный камень',
      asideLabel: 'Собственное производство',
      asideText: 'Кухни, шкафы, гардеробные и мебель для ванной — по размерам вашего помещения.',
      step1Title: 'Выезд замерщика',
      step1Text: 'Замерщик приезжает на объект, чтобы снять размеры под будущую мебель.',
      step2Title: 'Дизайн-проект', step2Value: 'Бесплатно при заказе',
      step2Text: 'Дизайн-проект бесплатно при оформлении заказа.',
      step3Title: 'Изготовление', step3Value: '15 дней',
      step3Text: 'Собственное производство. Срок изготовления — 15 дней.',
      step4Title: 'Доставка и установка', step4Value: 'Бесплатно',
      step4Text: 'Бесплатная доставка и установка готовой мебели.',
      step5Title: 'Гарантия качества',
      step5Text: 'Гарантия качества по условиям профиля @mebelken.',
      sectionAddressLabel: 'Адрес',
      addressTitle: 'Где нас найти',
      dataSource: 'Данные: 2ГИС',
      passNameLabel: 'Название', passNameValue: 'мебельный цех',
      passAddrLabel: 'Адрес', passAddrValue: 'Улица Шары Жиенкуловой, 18/7, Байконырский район, Астана',
      passHoursLabel: 'Режим', passHoursValue: 'Открывается в 10:00 · по предварительной записи',
      passPhoneLabel: 'Телефон', passRatingLabel: 'Рейтинг', passRatingValue: '64 оценки',
      routeBtn: 'Маршрут в 2ГИС', callBtn: 'Позвонить',
      mapCity: 'Астана · Байконыр', mapDistrict: 'Район Байконыр',
      mapStreet: 'ул. Шары Жиенкуловой', mapCross: '18/7',
      mapLink: 'Открыть в 2ГИС ↗',
      sectionContactLabel: 'Контакты',
      contactTitle: 'Обсудим ваш заказ',
      contactLead: 'Выберите, что нужно, и сообщение откроется в WhatsApp.',
      quickLabel: 'Быстрый вопрос',
      quickMeasure: 'Сколько стоит замер?',
      quickTerm: 'Срок изготовления',
      quickDesign: 'Дизайн-проект',
      directHead: 'Связаться напрямую',
      formTypeLabel: 'Что делаем',
      typeKitchen: 'Кухня', typeWardrobe: 'Шкаф', typeDressing: 'Гардеробная', typeBath: 'Ванная', typeOther: 'Другое',
      formNameLabel: 'Имя', formPhoneLabel: 'Телефон', formNoteLabel: 'Размеры или пожелания',
      formSubmit: 'Отправить в WhatsApp',
      formNote: 'Сообщение откроется в WhatsApp — данные никуда не отправляются с сайта.',
      phName: 'Как к вам обращаться', phPhone: '+7 ___ ___ __ __',
      phNote: 'Например: кухня 3,2 м, МДФ плёнка',
      directPhoneLabel: 'Телефон', directWhatsappLabel: 'WhatsApp · Instagram',
      directAddrLabel: 'Адрес', directAddrValue: 'Шары Жиенкуловой, 18/7 · Астана ↗',
      footerNote: 'Мебельный цех · Астана · @mebelken',
      toTop: 'Наверх ↑',
      lbCaption: 'Фото из Instagram',
      waHello: 'Здравствуйте! Интересует:',
      waName: 'Имя:', waPhone: 'Телефон:', waNote: 'Пожелания:',
      promptMeasure: 'Здравствуйте! Сколько стоит выезд замерщика?',
      promptTerm: 'Здравствуйте! Какой срок изготовления мебели?',
      promptDesign: 'Здравствуйте! Как получить дизайн-проект?',
      workAria: 'Открыть фото '
    },
    kk: {
      pageTitle: 'KEN — Астанадағы жиһаз цехы',
      pageDesc: 'Ken — Астанадағы жиһаз цехы, Шара Жиенқұлова көшесі, 18/7. Тапсырыспен жиһаз: ас бөлме, шкафтар, гардеробная. Instagram @mebelken.',
      skip: 'Мазмұнға өту',
      brandSub: 'жиһаз цехы',
      navWorks: 'Жұмыстар',
      navMaterials: 'Бағыттар',
      navProcess: 'Кезеңдер',
      navAddress: 'Мекенжай',
      navContact: 'Байланыс',
      headerCta: 'Жазу',
      heroEyebrow: 'Жиһаз цехы · Астана',
      heroTitleA: 'Тапсырыс жиһазы',
      heroTitleB: 'өз цехымыздан',
      heroLead: 'Ас бөлме, шкафтар, гардеробная және ванна бөлмесіне арналған жиһаз. Шара Жиенқұлова, 18/7 · Байқоңыр ауданы.',
      chipExp: 'жыл тәжірибе', chipTerm: 'күн мерзім', chipMeasure: 'өлшеуші келуі',
      heroCta: 'WhatsApp-қа жазу',
      heroSecondary: 'Жұмыстарды көру',
      factRatingLabel: 'Баға',
      factRatingValue: '/ 64 баға',
      factHoursLabel: 'Қабылдау',
      factHoursValue: '10:00-дан, жазылу бойынша',
      factPhoneLabel: 'Телефон',
      photoSource: 'Instagram фотосы',
      stampLabel: '2ГИС · 64 баға',
      scrollHint: 'Төмен сырғытыңыз',
      tick1: 'Ас бөлме', tick2: 'Шкафтар', tick3: 'Гардеробная',
      tick4: 'МДФ пленка', tick5: 'МДФ бояу', tick6: 'Жасанды тас',
      statExp: 'жыл тәжірибе · @mebelken',
      statTerm: 'күн дайындау · @mebelken',
      statMeasure: 'өлшеуші келуі · @mebelken',
      statRating: '/ 64 баға · 2ГИС',
      sectionWorksLabel: 'Жұмыстар',
      worksTitle: 'Instagram профилінен',
      worksNote: '@mebelken фотосуреттері. Үлкейту үшін басыңыз.',
      worksQuote: '«Астанада тапсырыспен жиһаз»',
      worksFooterText: 'Көбірек фото мен жарияланым профильде',
      worksFooterBtn: 'Профильді ашу',
      tagTumba: 'Тумба · шкаф', tagKitchen: 'Ас бөлме · шкаф',
      sectionMaterialsLabel: 'Бағыттар мен материалдар',
      materialsTitle: 'Не жасаймыз және неден',
      materialsNote: '@mebelken профилі бойынша. Бағытты таңдаңыз — өтінімге өтеміз.',
      directionsLabel: 'Бағыттар',
      directionsNote: '«Түрлі дизайн» — @mebelken профилінің сипаттамасынан',
      swatchesLabel: 'Материалдар',
      swatchesNote: 'Түс пен фактура үлгілері — көркемдік иллюстрация, материалдар каталогы емес.',
      zhkLabel: 'Жарияланымдардағы атаулар',
      zhkNote: '@mebelken жазбаларындағы ТК; жоғарыдағы нақты фотоға байланыстырылмаған',
      sectionProcessLabel: 'Кезеңдер',
      processTitle: 'Өлшеуден орнатуға дейін',
      processLead: '@mebelken профиліндегі шарттар мен материалдар.',
      mat1: 'МДФ пленка', mat2: 'МДФ бояу', mat3: 'Жасанды тас',
      asideLabel: 'Өз өндірісіміз',
      asideText: 'Ас бөлме, шкафтар, гардеробная және ваннаға арналған жиһаз — бөлме өлшеміңізге сәйкес.',
      step1Title: 'Өлшеушінің келуі',
      step1Text: 'Өлшеуші болашақ жиһаздың өлшемін алу үшін нысанға келеді.',
      step2Title: 'Дизайн жобасы', step2Value: 'Тапсырыспен тегін',
      step2Text: 'Тапсырыс ресімделгенде дизайн жобасы тегін.',
      step3Title: 'Дайындау', step3Value: '15 күн',
      step3Text: 'Өз өндірісіміз. Дайындау мерзімі — 15 күн.',
      step4Title: 'Жеткізу және орнату', step4Value: 'Тегін',
      step4Text: 'Дайын жиһазды тегін жеткізу және орнату.',
      step5Title: 'Сапа кепілдігі',
      step5Text: '@mebelken профиліндегі шарттар бойынша сапа кепілдігі.',
      sectionAddressLabel: 'Мекенжай',
      addressTitle: 'Бізді қайдан табуға болады',
      dataSource: 'Деректер: 2ГИС',
      passNameLabel: 'Атауы', passNameValue: 'жиһаз цехы',
      passAddrLabel: 'Мекенжай', passAddrValue: 'Шара Жиенқұлова көшесі, 18/7, Байқоңыр ауданы, Астана',
      passHoursLabel: 'Жұмыс уақыты', passHoursValue: 'Ертең 10:00 ашылады · алдын ала жазылу арқылы',
      passPhoneLabel: 'Телефон', passRatingLabel: 'Баға', passRatingValue: '64 баға',
      routeBtn: '2ГИС-те маршрут', callBtn: 'Қоңырау шалу',
      mapCity: 'Астана · Байқоңыр', mapDistrict: 'Байқоңыр ауданы',
      mapStreet: 'Шара Жиенқұлова көшесі', mapCross: '18/7',
      mapLink: '2ГИС-те ашу ↗',
      sectionContactLabel: 'Байланыс',
      contactTitle: 'Тапсырысыңызды талқылайық',
      contactLead: 'Қажеттісін таңдаңыз — хабарлама WhatsApp-та ашылады.',
      quickLabel: 'Жылдам сұрақ',
      quickMeasure: 'Өлшеу қанша тұрады?',
      quickTerm: 'Дайындау мерзімі',
      quickDesign: 'Дизайн жобасы',
      directHead: 'Тікелей байланыс',
      formTypeLabel: 'Не дайындаймыз',
      typeKitchen: 'Ас бөлме', typeWardrobe: 'Шкаф', typeDressing: 'Гардеробная', typeBath: 'Ванна бөлмесі', typeOther: 'Басқа',
      formNameLabel: 'Есіміңіз', formPhoneLabel: 'Телефон', formNoteLabel: 'Өлшемдер немесе тілектер',
      formSubmit: 'WhatsApp-қа жіберу',
      formNote: 'Хабарлама WhatsApp-та ашылады — деректеріңіз сайтта сақталмайды.',
      phName: 'Сізге қалай жүгіну керек', phPhone: '+7 ___ ___ __ __',
      phNote: 'Мысалы: ас бөлме 3,2 м, МДФ пленка',
      directPhoneLabel: 'Телефон', directWhatsappLabel: 'WhatsApp · Instagram',
      directAddrLabel: 'Мекенжай', directAddrValue: 'Шара Жиенқұлова, 18/7 · Астана ↗',
      footerNote: 'Жиһаз цехы · Астана · @mebelken',
      toTop: 'Жоғары ↑',
      lbCaption: 'Instagram фотосы',
      waHello: 'Сәлеметсіз бе! Мені қызықтырады:',
      waName: 'Есім:', waPhone: 'Телефон:', waNote: 'Тілектер:',
      promptMeasure: 'Сәлеметсіз бе! Өлшеуші келуі қанша тұрады?',
      promptTerm: 'Сәлеметсіз бе! Жиһаздың дайындау мерзімі қандай?',
      promptDesign: 'Сәлеметсіз бе! Дизайн жобасын қалай алуға болады?',
      workAria: 'Фотоны ашу '
    }
  };

  var lang = 'ru';
  try {
    var saved = localStorage.getItem('ken-lang');
    if (saved === 'kk' || saved === 'ru') lang = saved;
  } catch (e) { /* storage unavailable */ }

  var i18nNodes = document.querySelectorAll('[data-i18n]');
  var placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
  var workCards = Array.prototype.slice.call(document.querySelectorAll('.work-card'));

  function applyLanguage(next) {
    lang = next === 'kk' ? 'kk' : 'ru';
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.pageDesc);
    for (var i = 0; i < i18nNodes.length; i++) {
      var key = i18nNodes[i].getAttribute('data-i18n');
      if (dict[key]) i18nNodes[i].textContent = dict[key];
    }
    for (var p = 0; p < placeholderNodes.length; p++) {
      var pKey = placeholderNodes[p].getAttribute('data-i18n-placeholder');
      if (dict[pKey]) placeholderNodes[p].setAttribute('placeholder', dict[pKey]);
    }
    var langBtns = document.querySelectorAll('.lang-btn');
    for (var j = 0; j < langBtns.length; j++) {
      var active = langBtns[j].getAttribute('data-lang') === lang;
      langBtns[j].classList.toggle('is-active', active);
      langBtns[j].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
    for (var k = 0; k < workCards.length; k++) {
      workCards[k].setAttribute('aria-label', dict.workAria + (k + 1) + ' / @mebelken');
    }
    try { localStorage.setItem('ken-lang', lang); } catch (e) { /* ignore */ }
  }
  applyLanguage(lang);

  var langButtons = document.querySelectorAll('.lang-btn');
  for (var l = 0; l < langButtons.length; l++) {
    langButtons[l].addEventListener('click', function () {
      applyLanguage(this.getAttribute('data-lang'));
    });
  }

  /* Header scroll state + progress + hero parallax */
  var header = document.getElementById('siteHeader');
  var mainNav = document.getElementById('mainNav');
  var menuToggle = document.getElementById('menuToggle');
  var progress = document.getElementById('scrollProgress');
  var heroFrame = document.querySelector('.hero-collage');
  var lastY = window.scrollY || 0;
  var ticking = false;

  function onScrollFrame() {
    ticking = false;
    var y = window.scrollY || 0;
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.transform = 'scaleX(' + Math.min(1, y / max) + ')';

    var menuOpen = mainNav.classList.contains('is-open');
    if (!menuOpen && y > 220 && y > lastY + 6) header.classList.add('is-hidden');
    else if (y < lastY - 6 || y <= 120) header.classList.remove('is-hidden');
    lastY = y;

    if (heroFrame && !reducedMotion.matches && window.innerWidth > 820 && y < window.innerHeight * 1.2) {
      heroFrame.style.transform = 'translate3d(0,' + (y * -0.045).toFixed(1) + 'px,0)';
    } else if (heroFrame) {
      heroFrame.style.transform = '';
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  window.addEventListener('resize', onScrollFrame, { passive: true });
  onScrollFrame();

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -35px 0px' });
    for (var r = 0; r < reveals.length; r++) revealObserver.observe(reveals[r]);
  } else {
    for (var rr = 0; rr < reveals.length; rr++) reveals[rr].classList.add('is-visible');
  }

  /* Active nav link */
  var navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  var sections = ['works', 'materials', 'process', 'address', 'contact'];
  if ('IntersectionObserver' in window) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        for (var i = 0; i < navLinks.length; i++) {
          navLinks[i].classList.toggle('is-current', navLinks[i].getAttribute('href') === '#' + entry.target.id);
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) navObserver.observe(el);
    });
  }

  /* Mobile menu */
  function setMenu(open) {
    mainNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) header.classList.remove('is-hidden');
  }
  menuToggle.addEventListener('click', function () {
    setMenu(!mainNav.classList.contains('is-open'));
  });
  for (var n = 0; n < navLinks.length; n++) {
    navLinks[n].addEventListener('click', function () { setMenu(false); });
  }

  /* Accordion */
  var accItems = document.querySelectorAll('.acc-item');
  for (var a = 0; a < accItems.length; a++) {
    accItems[a].querySelector('.acc-trigger').addEventListener('click', function () {
      var item = this.parentNode;
      var willOpen = !item.classList.contains('is-open');
      for (var i = 0; i < accItems.length; i++) {
        accItems[i].classList.remove('is-open');
        accItems[i].querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
      }
      if (willOpen) {
        item.classList.add('is-open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* Lightbox */
  var lightbox = document.getElementById('lightbox');
  var lbImage = document.getElementById('lbImage');
  var lbSource = document.getElementById('lbSource');
  var lbCounter = document.getElementById('lbCounter');
  var lbIndex = 0;
  var lastFocused = null;

  function renderLightbox() {
    var num = String(lbIndex + 1).padStart(2, '0');
    lbSource.setAttribute('srcset', 'assets/img/work-' + (lbIndex + 1) + '.avif');
    lbImage.setAttribute('src', 'assets/img/work-' + (lbIndex + 1) + '.webp');
    lbImage.setAttribute('alt', I18N[lang].workAria + (lbIndex + 1) + ' / @mebelken');
    lbCounter.textContent = num + ' / 06';
  }
  function openLightbox(index, trigger) {
    lbIndex = index;
    lastFocused = trigger;
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = lightbox.querySelector('.lb-close');
    if (closeBtn) closeBtn.focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }
  function stepLightbox(delta) {
    lbIndex = (lbIndex + delta + workCards.length) % workCards.length;
    renderLightbox();
  }
  for (var w = 0; w < workCards.length; w++) {
    workCards[w].addEventListener('click', function () {
      openLightbox(parseInt(this.getAttribute('data-work'), 10) - 1, this);
    });
  }
  var closeEls = lightbox.querySelectorAll('[data-close]');
  for (var c = 0; c < closeEls.length; c++) {
    closeEls[c].addEventListener('click', closeLightbox);
  }
  document.getElementById('lbPrev').addEventListener('click', function () { stepLightbox(-1); });
  document.getElementById('lbNext').addEventListener('click', function () { stepLightbox(1); });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'Tab') {
        var focusables = lightbox.querySelectorAll('button, a');
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (e.key === 'Escape' && mainNav.classList.contains('is-open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  var touchStartX = 0;
  lightbox.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener('touchend', function (e) {
    var diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 48) stepLightbox(diff < 0 ? 1 : -1);
  }, { passive: true });

  /* WhatsApp composer (static, no data leaves the browser) */
  var choices = document.querySelectorAll('#typeChoices .choice');
  var selectedType = 'Кухня';

  function selectTypeByValue(valueRu) {
    for (var i = 0; i < choices.length; i++) {
      var on = choices[i].getAttribute('data-value') === valueRu;
      choices[i].classList.toggle('is-selected', on);
      choices[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) selectedType = choices[i].getAttribute(lang === 'kk' ? 'data-value-kk' : 'data-value');
    }
  }
  for (var ch = 0; ch < choices.length; ch++) {
    choices[ch].addEventListener('click', function () {
      selectTypeByValue(this.getAttribute('data-value'));
    });
  }
  var directionRows = document.querySelectorAll('.direction-row');
  for (var dr = 0; dr < directionRows.length; dr++) {
    directionRows[dr].addEventListener('click', function () {
      selectTypeByValue(this.getAttribute('data-type'));
      var contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    });
  }

  var quickPrompts = document.querySelectorAll('.quick-btn');
  for (var q = 0; q < quickPrompts.length; q++) {
    quickPrompts[q].addEventListener('click', function () {
      var d = I18N[lang];
      var key = 'prompt' + this.getAttribute('data-prompt').charAt(0).toUpperCase() + this.getAttribute('data-prompt').slice(1);
      var text = d[key] || d.waHello;
      window.open('https://wa.me/77026726166?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
    });
  }

  var orderForm = document.getElementById('orderForm');
  orderForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = I18N[lang];
    var name = (orderForm.elements.name.value || '').trim().slice(0, 60);
    var phone = (orderForm.elements.phone.value || '').trim().slice(0, 30);
    var note = (orderForm.elements.note.value || '').trim().slice(0, 400);
    var lines = [d.waHello, selectedType];
    if (name) lines.push(d.waName + ' ' + name);
    if (phone) lines.push(d.waPhone + ' ' + phone);
    if (note) lines.push(d.waNote + ' ' + note);
    var url = 'https://wa.me/77026726166?text=' + encodeURIComponent(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
