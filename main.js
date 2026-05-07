// ==========================================================================
// American Dream — Main JavaScript
// Vanilla JS only. Handles: mobile drawer, scroll-reveal, menu filtering,
// toast notifications, reservation form, date input, testimonials carousel.
// ==========================================================================

// ── i18n ──────────────────────────────────────────────────────────────────
const translations = {
  pl: {
    'nav.menu': 'Menu', 'nav.reservation': 'Rezerwacja', 'nav.reviews': 'Opinie',
    'nav.about': 'O nas', 'nav.cta': 'Zarezerwuj Stolik',
    'hero.headline': 'Prawdziwe Amerykańskie smaki<br>w jednym <em>miejscu.</em>',
    'hero.lede': 'Otwarty ogień. Dojrzewana wołowina. Bourbon bez lodu.<br>Nie wymyślamy klasyków na nowo — po prostu robimy je jak trzeba.',
    'hero.btn.menu': 'Zobacz Menu', 'hero.btn.reserve': 'Zarezerwuj Stolik',
    'stat.locations': 'Lokalizacje', 'stat.guests': 'Zadowolonych gości', 'stat.rating': 'Średnia ocena',
    'menu.eyebrow': 'Nasze Menu', 'menu.title': 'Wybór <em>szefa kuchni</em>',
    'menu.sub': 'Każde danie to osobna historia. Wybierz swoje.',
    'filter.all': 'Wszystko', 'filter.burger': 'Burgery', 'filter.steak': 'Steki',
    'filter.ribs': 'Żeberka', 'filter.chicken': 'Kurczak', 'filter.other': 'Inne',
    'cat.burger': 'Burger', 'cat.steak': 'Stek', 'cat.ribs': 'Żeberka',
    'cat.chicken': 'Kurczak', 'cat.other': 'Inne',
    'card.order': 'Dodaj do koszyka',
    'badge.bestseller': 'Bestseller', 'badge.chefs-pick': 'Szef poleca', 'badge.premium': 'Premium',
    'desc.bbq-burger': 'Wołowina Black Angus, bekon dymiony, cheddar, sos BBQ własnej roboty, cebula prażona, brioche.',
    'desc.bacon-cheese': 'Gruby placek wołowy, podwójny bekon, American cheese, musztarda, korniszony, bun maślany.',
    'desc.chicken-burger': 'Filet z kurczaka w chrupiącej panierce, sałata lodowa, pomidor, majonez czosnkowy, brioche.',
    'desc.classic-cheese': 'Klasyczny placek wołowy, cheddar, sałata, pomidor, cebula, ketchup, musztarda.',
    'desc.double-cheese': 'Dwa placki smash, podwójny cheddar, karmelizowana cebula, sos special, bun sezamowy.',
    'desc.pulled-pork': 'Wieprzowina duszona 12 h, colesław własnej roboty, glazura BBQ smoke, dill pickles, brioche.',
    'desc.spicy-burger': 'Wołowina, jalapeño smażone, sriracha mayo, pepper jack cheese, sałata, pomidor, chilli crisp.',
    'desc.ny-strip': 'Polędwica nowojorska dojrzewana 28 dni, grillowana na węglu, sos chimichurri, frytki steak-cut.',
    'desc.tbone': 'Klasyczny T-Bone dojrzewany 35 dni, masło ziołowe, sól fleur de sel, thyme, pieczone warzywa.',
    'desc.sirloin': 'Polędwica sirloin dojrzewana 28 dni, grillowana na węglu, masło ziołowe, frytki steak-cut.',
    'desc.bbq-ribs': 'Żeberka wieprzowe low & slow 6 h, glazura BBQ, frytki steak-cut, colesław, corn on the cob.',
    'desc.beef-ribs': 'Wołowe żeberka wędzone 8 h na dębie, glazura whisky BBQ, puree ziemniaczane, grillowana kukurydza.',
    'desc.smoked-ribs': 'Żeberka wędzone na zimno 10 h, glazura miodowo-chipotle, grillowana kukurydza, colesław.',
    'desc.wings': 'Skrzydełka w glazurze buffalo, sos rancherski, seler naciowy, chilli flakes.',
    'desc.tenders': 'Chrupiące paski z fileta, panierka buttermilk, sos miodowo-musztardowy, colesław.',
    'desc.fried-chicken': 'Kurczak po południowemu, podwójna panierka, pikantny sos hot sauce, kiszone ogórki.',
    'desc.fries': 'Grube frytki z ziemniaka russet, sól morska, rosemary, sos cheddar na boku.',
    'desc.onion-rings': 'Cebula słodka w cieście piwnym, chrupiąca panierka, sos rancherski z jalapeño.',
    'desc.corn': 'Kolba kukurydzy z grilla, masło chipotle, ser cotija, limonka, chili, kolendra.',
    'desc.hotdog': 'Kiełbaska wołowa w bułce brioche, musztarda, ketchup, karmelizowana cebula, korniszony.',
    'specials.eyebrow': 'Oferty specjalne', 'specials.title': 'Wróć po <em>więcej</em>',
    'special1.title': 'Happy Hour Steak', 'special1.desc': 'Każdy stek 20% taniej. Wtorek i środa, tylko przy barze — pierwsze miejsca, ostatni kawałek.', 'special1.detail': 'Wt–Śr · 17.00 – 19.00',
    'special2.title': 'Burger & Beer', 'special2.desc': 'Dowolny burger + kufel craft beera z naszej listy. Cena zestaw bez kompromisów.', 'special2.detail': 'Cały tydzień · 42,99 zł',
    'special3.title': 'Sunday Tomahawk', 'special3.desc': 'Niedzielny sharing dla dwojga: tomahawk, dwie strony, butelka czerwonego. Rezerwacja obowiązkowa.', 'special3.detail': 'Niedziela · od 18.00',
    'res.eyebrow': 'Rezerwacja', 'res.title': 'Zarezerwuj <em>swój stolik</em>',
    'res.desc': 'Zadzwoń albo wypełnij formularz — potwierdzimy SMS-em w ciągu godziny.',
    'form.name': 'Imię i nazwisko', 'form.name.ph': 'Jan Kowalski',
    'form.phone': 'Telefon', 'form.date': 'Data', 'form.time': 'Godzina',
    'form.guests': 'Liczba osób', 'form.location': 'Lokalizacja',
    'form.notes': 'Uwagi (opcjonalnie)', 'form.notes.ph': 'Urodziny, alergie, stolik przy oknie...',
    'form.submit': 'Zarezerwuj Stolik',
    'guests.1': '1 osoba', 'guests.2': '2 osoby', 'guests.3': '3 osoby', 'guests.4': '4 osoby',
    'guests.5': '5 osób', 'guests.6': '6 osób', 'guests.7': '7–10 osób (event)',
    'testi.eyebrow': 'Opinie gości', 'testi.title': 'Co mówią <em>nasi goście</em>',
    'about.eyebrow': 'O American Dream', 'about.title': 'Grillujemy nad<br><em>otwartym ogniem.</em>',
    'about.badge': 'Otwarte od 2018',
    'about.p1': 'American Dream to nie restauracja — to scena. Każde danie podajemy pod ciepłym reflektorem, każde mięso dojrzewa przez minimum 28 dni. To jest prawdziwa rzecz.',
    'about.p2': 'Nasi szefowie kuchni szkolili się w Teksasie i Nowym Jorku. Bourbon mamy z Kentucky. Wołowinę od polskich hodowców, którzy rozumieją, że dobre mięso nie potrzebuje wymówek.',
    'pillar1.title': '28+ dni', 'pillar1.sub': 'Dojrzewanie wołowiny',
    'pillar2.title': 'Drewno dębowe', 'pillar2.sub': 'Grillujemy na żywym ogniu',
    'pillar3.title': 'Dziennie świeże', 'pillar3.sub': 'Zero mrożonek w menu',
    'footer.tagline': 'Premium American grill. Dark room, glowing plate, real thing. Trzecia lokalizacja — Wrocław — otwarta 2024.',
    'footer.hours.title': 'Godziny otwarcia',
    'footer.hours.1': '<strong>Pon–Czw</strong> 17.00 – 23.00',
    'footer.hours.2': '<strong>Pt–Sob</strong> 16.00 – 00.00',
    'footer.hours.3': '<strong>Niedziela</strong> 16.00 – 22.00',
    'footer.col.locations': 'Lokalizacje', 'footer.col.contact': 'Kontakt',
    'footer.copy': '© 2024 American Dream Sp. z o.o. · Wszelkie prawa zastrzeżone.',
    'footer.privacy': 'Polityka prywatności', 'footer.terms': 'Regulamin', 'footer.cookies': 'Cookies',
    'toast.sub': 'American Dream · Dostawa wkrótce',
  },
  en: {
    'nav.menu': 'Menu', 'nav.reservation': 'Reservation', 'nav.reviews': 'Reviews',
    'nav.about': 'About', 'nav.cta': 'Book a Table',
    'hero.headline': 'Real American flavors,<br>all in one <em>place.</em>',
    'hero.lede': 'Open fire. Dry-aged beef. Bourbon neat.<br>We don\'t reinvent the classics — we just do them right.',
    'hero.btn.menu': 'See Menu', 'hero.btn.reserve': 'Book a Table',
    'stat.locations': 'Locations', 'stat.guests': 'Happy guests', 'stat.rating': 'Average rating',
    'menu.eyebrow': 'Our Menu', 'menu.title': 'Chef\'s <em>selection</em>',
    'menu.sub': 'Every dish has its own story. Find yours.',
    'filter.all': 'All', 'filter.burger': 'Burgers', 'filter.steak': 'Steaks',
    'filter.ribs': 'Ribs', 'filter.chicken': 'Chicken', 'filter.other': 'Other',
    'cat.burger': 'Burger', 'cat.steak': 'Steak', 'cat.ribs': 'Ribs',
    'cat.chicken': 'Chicken', 'cat.other': 'Other',
    'card.order': 'Add to order',
    'badge.bestseller': 'Bestseller', 'badge.chefs-pick': 'Chef\'s pick', 'badge.premium': 'Premium',
    'desc.bbq-burger': 'Black Angus beef, smoked bacon, cheddar, house-made BBQ sauce, caramelized onion, brioche.',
    'desc.bacon-cheese': 'Thick beef patty, double bacon, American cheese, mustard, pickles, butter bun.',
    'desc.chicken-burger': 'Crispy breaded chicken fillet, iceberg lettuce, tomato, garlic mayo, brioche.',
    'desc.classic-cheese': 'Classic beef patty, cheddar, lettuce, tomato, onion, ketchup, mustard.',
    'desc.double-cheese': 'Two smash patties, double cheddar, caramelized onion, special sauce, sesame bun.',
    'desc.pulled-pork': 'Pork slow-cooked 12 h, house coleslaw, BBQ smoke glaze, dill pickles, brioche.',
    'desc.spicy-burger': 'Beef, fried jalapeños, sriracha mayo, pepper jack cheese, lettuce, tomato, chilli crisp.',
    'desc.ny-strip': '28-day dry-aged strip loin, charcoal-grilled, chimichurri sauce, steak-cut fries.',
    'desc.tbone': 'Classic T-Bone dry-aged 35 days, herb butter, fleur de sel, thyme, roasted vegetables.',
    'desc.sirloin': '28-day dry-aged sirloin, charcoal-grilled, herb butter, steak-cut fries.',
    'desc.bbq-ribs': 'Pork ribs low & slow 6 h, BBQ glaze, steak-cut fries, coleslaw, corn on the cob.',
    'desc.beef-ribs': 'Beef ribs smoked 8 h on oak, whisky BBQ glaze, mashed potato, grilled corn.',
    'desc.smoked-ribs': 'Cold-smoked ribs 10 h, honey-chipotle glaze, grilled corn, coleslaw.',
    'desc.wings': 'Wings in buffalo glaze, ranch sauce, celery, chilli flakes.',
    'desc.tenders': 'Crispy buttermilk chicken strips, honey mustard sauce, coleslaw.',
    'desc.fried-chicken': 'Southern-style fried chicken, double breading, hot sauce, pickles.',
    'desc.fries': 'Thick-cut russet fries, sea salt, rosemary, cheddar sauce on the side.',
    'desc.onion-rings': 'Sweet onion in beer batter, crispy breading, jalapeño ranch sauce.',
    'desc.corn': 'Grilled corn cob, chipotle butter, cotija cheese, lime, chilli, coriander.',
    'desc.hotdog': 'Beef sausage in brioche bun, mustard, ketchup, caramelized onion, pickles.',
    'specials.eyebrow': 'Special offers', 'specials.title': 'Come back for <em>more</em>',
    'special1.title': 'Happy Hour Steak', 'special1.desc': 'Every steak 20% off. Tuesday & Wednesday, bar seats only — first come, last cut.', 'special1.detail': 'Tue–Wed · 5 pm – 7 pm',
    'special2.title': 'Burger & Beer', 'special2.desc': 'Any burger + a pint of craft beer from our list. Set price, no compromises.', 'special2.detail': 'All week · 42.99 zł',
    'special3.title': 'Sunday Tomahawk', 'special3.desc': 'Sunday sharing for two: tomahawk, two sides, bottle of red. Reservation required.', 'special3.detail': 'Sunday · from 6 pm',
    'res.eyebrow': 'Reservation', 'res.title': 'Book <em>your table</em>',
    'res.desc': 'Call us or fill in the form — we\'ll confirm by SMS within one hour.',
    'form.name': 'Full name', 'form.name.ph': 'John Smith',
    'form.phone': 'Phone', 'form.date': 'Date', 'form.time': 'Time',
    'form.guests': 'Number of guests', 'form.location': 'Location',
    'form.notes': 'Notes (optional)', 'form.notes.ph': 'Birthday, allergies, window table...',
    'form.submit': 'Book a Table',
    'guests.1': '1 person', 'guests.2': '2 people', 'guests.3': '3 people', 'guests.4': '4 people',
    'guests.5': '5 people', 'guests.6': '6 people', 'guests.7': '7–10 people (event)',
    'testi.eyebrow': 'Guest reviews', 'testi.title': 'What our <em>guests say</em>',
    'about.eyebrow': 'About American Dream', 'about.title': 'Grilling over<br><em>open fire.</em>',
    'about.badge': 'Open since 2018',
    'about.p1': 'American Dream is not a restaurant — it\'s a stage. Every dish served under a warm spotlight, every cut aged for a minimum of 28 days. This is the real thing.',
    'about.p2': 'Our chefs trained in Texas and New York. Bourbon from Kentucky. Beef from Polish farmers who understand that great meat needs no excuses.',
    'pillar1.title': '28+ days', 'pillar1.sub': 'Beef dry-aging',
    'pillar2.title': 'Oak wood', 'pillar2.sub': 'Grilled over live fire',
    'pillar3.title': 'Daily fresh', 'pillar3.sub': 'Zero frozen ingredients',
    'footer.tagline': 'Premium American grill. Dark room, glowing plate, real thing. Third location — Wrocław — opened 2024.',
    'footer.hours.title': 'Opening hours',
    'footer.hours.1': '<strong>Mon–Thu</strong> 5 pm – 11 pm',
    'footer.hours.2': '<strong>Fri–Sat</strong> 4 pm – midnight',
    'footer.hours.3': '<strong>Sunday</strong> 4 pm – 10 pm',
    'footer.col.locations': 'Locations', 'footer.col.contact': 'Contact',
    'footer.copy': '© 2024 American Dream Sp. z o.o. · All rights reserved.',
    'footer.privacy': 'Privacy policy', 'footer.terms': 'Terms', 'footer.cookies': 'Cookies',
    'toast.sub': 'American Dream · Delivery coming soon',
  },
};

let currentLang = 'pl';

function applyLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.getElementById('langToggle').textContent = lang === 'pl' ? 'EN' : 'PL';
  document.title = lang === 'pl'
    ? 'American Dream — Grill & Steakhouse'
    : 'American Dream — Grill & Steakhouse';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.placeholder = t[key];
  });
}

document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'pl' ? 'en' : 'pl');
});

// ── MOBILE HAMBURGER + DRAWER ─────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const drawer    = document.getElementById('nav-drawer');
let drawerOpen  = false;

hamburger.addEventListener('click', () => {
  drawerOpen = !drawerOpen;
  drawer.classList.toggle('open', drawerOpen);

  const spans = hamburger.querySelectorAll('span');
  if (drawerOpen) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.drawer-link').forEach(link => {
  link.addEventListener('click', () => {
    drawerOpen = false;
    drawer.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});

// ── SCROLL REVEAL ─────────────────────────────────────────────────────────
// Stagger delay is based on the element's position among its siblings.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const siblings = entry.target.parentElement.querySelectorAll('.reveal');
    let delay = 0;
    siblings.forEach((el, idx) => {
      if (el === entry.target) delay = idx * 80;
    });

    setTimeout(() => entry.target.classList.add('visible'), delay);
    revealObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px',
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── MENU FILTERS ──────────────────────────────────────────────────────────
// Two rAF frames force a style recalculation between opacity:0 and opacity:1
// so the fade-in re-triggers on each filter switch.
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards  = document.querySelectorAll('.menu-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    let visibleIndex = 0;

    menuCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;

      if (match) {
        const delay = visibleIndex++ * 50;
        card.classList.remove('hidden');
        card.style.opacity    = '0';
        card.style.transform  = 'translateY(16px)';
        card.style.transition = 'none';

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            card.style.transition = `opacity 300ms ease ${delay}ms, transform 300ms ease ${delay}ms`;
            card.style.opacity    = '1';
            card.style.transform  = 'none';
          });
        });
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── TOAST ─────────────────────────────────────────────────────────────────
let toastTimer;

function addToast(dishName) {
  const toast     = document.getElementById('toast');
  const toastText = document.getElementById('toast-text');

  toastText.textContent = `Dodano: ${dishName}`;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

window.addToast = addToast;

// ── RESERVATION FORM ──────────────────────────────────────────────────────
const ARROW_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2"
     stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
</svg>`;

function handleReservation(e) {
  e.preventDefault();

  const form = e.target;
  const btn  = form.querySelector('.btn-primary');

  btn.textContent   = 'Wysyłanie...';
  btn.style.opacity = '0.7';
  btn.disabled      = true;

  // --- DEMO ---
  setTimeout(() => {
    btn.innerHTML        = '✓ Rezerwacja przyjęta';
    btn.style.opacity    = '1';
    btn.style.background = '#2d6a4f';
    form.reset();
    setTimeout(() => {
      btn.innerHTML        = `Zarezerwuj Stolik ${ARROW_SVG}`;
      btn.style.background = '';
      btn.disabled         = false;
    }, 3500);
  }, 1400);

  // --- PRODUKCJA: odkomentuj i podmień URL na endpoint Formspree ---
  // fetch('URL', {
  //   method:  'POST',
  //   headers: { 'Accept': 'application/json' },
  //   body:    new FormData(form),
  // })
  //   .then(res => {
  //     if (!res.ok) throw new Error();
  //     btn.innerHTML        = '✓ Rezerwacja przyjęta';
  //     btn.style.opacity    = '1';
  //     btn.style.background = '#2d6a4f';
  //     form.reset();
  //     setTimeout(() => {
  //       btn.innerHTML        = `Zarezerwuj Stolik ${ARROW_SVG}`;
  //       btn.style.background = '';
  //       btn.disabled         = false;
  //     }, 3500);
  //   })
  //   .catch(() => {
  //     btn.textContent      = 'Błąd — spróbuj ponownie';
  //     btn.style.opacity    = '1';
  //     btn.style.background = '#c0392b';
  //     setTimeout(() => {
  //       btn.innerHTML        = `Zarezerwuj Stolik ${ARROW_SVG}`;
  //       btn.style.background = '';
  //       btn.disabled         = false;
  //     }, 3500);
  //   });
}

window.handleReservation = handleReservation;

// ── DATE INPUT ────────────────────────────────────────────────────────────
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today     = new Date().toISOString().split('T')[0];
  dateInput.min   = today;
  dateInput.value = today;
}

// ── TESTIMONIALS CAROUSEL ─────────────────────────────────────────────────
(function () {
  const track    = document.getElementById('testiTrack');
  const dotsWrap = document.getElementById('testiDots');
  const btnPrev  = document.querySelector('.testi-btn--prev');
  const btnNext  = document.querySelector('.testi-btn--next');
  if (!track || !dotsWrap || !btnPrev || !btnNext) return;

  const cards  = Array.from(track.children);
  const total  = cards.length;
  let perView  = getPerView();
  let current  = 0;

  function getPerView() {
    if (window.innerWidth <= 768)  return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function maxIndex() { return total - perView; }

  function buildDots() {
    dotsWrap.innerHTML = '';
    for (let i = 0; i <= maxIndex(); i++) {
      const d = document.createElement('button');
      d.className = 'testi-dot' + (i === current ? ' active' : '');
      d.setAttribute('aria-label', 'Opinia ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function goTo(index) {
    // Wrap around: left of first → go to last, right of last → go to first
    if (index < 0) index = maxIndex();
    if (index > maxIndex()) index = 0;
    current = index;
    const cardW = cards[0].getBoundingClientRect().width;
    const gap   = parseFloat(getComputedStyle(track).gap) || 20;
    track.style.transform = `translateX(-${current * (cardW + gap)}px)`;
    dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current));
    btnPrev.disabled = false;
    btnNext.disabled = false;
  }

  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));

  // Swipe support
  let startX = 0;
  track.parentElement.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.parentElement.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
  });

  window.addEventListener('resize', () => {
    const newPer = getPerView();
    if (newPer !== perView) { perView = newPer; current = 0; buildDots(); }
    goTo(current);
  });

  buildDots();
  goTo(0);
})();
