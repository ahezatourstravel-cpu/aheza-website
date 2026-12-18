/* ═══════════════════════════════════════════════════
   AHEZA TOURS & TRAVEL — main.js
   "Memories That Stay"
═══════════════════════════════════════════════════ */

/* ════════════════════ NAV ════════════════════ */
const mainNav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  mainNav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ════════════════════ HAMBURGER ════════════════════ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeMobile() {
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}
mobileClose.addEventListener('click', closeMobile);

/* ════════════════════ COUNTRY & PHONE CODE DROPDOWNS ════════════════════ */
/* COUNTRIES array is defined in assets/js/countries.js, loaded before this file */
function populateCountrySelect(selectEl, placeholder) {
  if (!selectEl) return;
  const placeholderOption = document.createElement('option');
  placeholderOption.value = '';
  placeholderOption.textContent = placeholder;
  selectEl.appendChild(placeholderOption);
  COUNTRIES.forEach(c => {
    const option = document.createElement('option');
    option.value = c.name;
    option.textContent = c.name;
    option.dataset.countryCode = c.code;
    selectEl.appendChild(option);
  });
}

function populatePhoneCodeSelect(selectEl, defaultDial) {
  if (!selectEl) return;
  let defaultSelected = false;
  COUNTRIES.forEach(c => {
    const option = document.createElement('option');
    option.value = c.dial;
    option.textContent = `${c.dial} (${c.code})`;
    option.dataset.countryCode = c.code;
    if (!defaultSelected && c.dial === defaultDial) {
      option.selected = true;
      defaultSelected = true;
    }
    selectEl.appendChild(option);
  });
}

let nextFlagPickerId = 0;

populateCountrySelect(document.getElementById('cf-country'), '— Select your country —');
populatePhoneCodeSelect(document.getElementById('cf-phone-code'), '+250');

populateCountrySelect(document.getElementById('rv-country'), '— Select your country —');

populateCountrySelect(document.getElementById('pm-country'), 'Select country');
populatePhoneCodeSelect(document.getElementById('pm-phone-code'), '+250');

function createCountryFlag(country, eager) {
  const flag = document.createElement('img');
  flag.className = 'flag-picker-flag';
  flag.src = `https://flagcdn.com/w40/${country.code.toLowerCase()}.png`;
  flag.alt = '';
  flag.width = 20;
  flag.height = 15;
  flag.loading = eager ? 'eager' : 'lazy';
  flag.decoding = 'async';
  flag.referrerPolicy = 'no-referrer';
  flag.addEventListener('error', () => {
    const fallback = document.createElement('span');
    fallback.className = 'flag-picker-emoji';
    fallback.textContent = country.flag;
    flag.replaceWith(fallback);
  }, { once: true });
  return flag;
}

function enhanceFlagPicker(selectEl, placeholder, isPhone) {
  if (!selectEl) return;

  const picker = document.createElement('div');
  picker.className = `flag-picker${isPhone ? ' flag-picker-phone' : ''}`;
  selectEl.parentNode.insertBefore(picker, selectEl);
  picker.appendChild(selectEl);
  selectEl.classList.add('flag-picker-native');
  selectEl.tabIndex = -1;
  selectEl.setAttribute('aria-hidden', 'true');

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'flag-picker-trigger';
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-label', isPhone ? 'Select phone country code' : 'Select country');

  const selectedFlag = document.createElement('span');
  selectedFlag.className = 'flag-picker-selected-flag';
  selectedFlag.setAttribute('aria-hidden', 'true');
  const selectedText = document.createElement('span');
  selectedText.className = 'flag-picker-selected-text';
  const chevron = document.createElement('span');
  chevron.className = 'flag-picker-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  chevron.textContent = '▾';
  trigger.append(selectedFlag, selectedText, chevron);
  picker.appendChild(trigger);

  const menu = document.createElement('div');
  menu.className = 'flag-picker-menu';
  menu.id = `flag-picker-${++nextFlagPickerId}`;
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-label', isPhone ? 'Choose a phone country code' : 'Choose a country');
  trigger.setAttribute('aria-controls', menu.id);

  const search = document.createElement('input');
  search.type = 'search';
  search.className = 'flag-picker-search';
  search.placeholder = 'Search countries';
  search.autocomplete = 'off';
  search.spellcheck = false;
  search.setAttribute('aria-label', 'Search countries');

  const list = document.createElement('div');
  list.className = 'flag-picker-options';
  list.setAttribute('role', 'listbox');
  menu.append(search, list);
  document.body.appendChild(menu);

  function getSelectedCountry() {
    const code = selectEl.selectedOptions[0]?.dataset.countryCode;
    return COUNTRIES.find(country => country.code === code);
  }

  function refreshSelection() {
    const country = getSelectedCountry();
    selectedFlag.replaceChildren();
    if (country) {
      selectedFlag.appendChild(createCountryFlag(country, true));
      selectedText.textContent = isPhone ? country.dial : country.name;
      trigger.setAttribute('aria-label', isPhone
        ? `Select phone country code, ${country.name} ${country.dial}`
        : `Select country, ${country.name}`);
    } else {
      selectedText.textContent = placeholder;
      trigger.setAttribute('aria-label', isPhone ? 'Select phone country code' : 'Select country');
    }
    Array.from(list.children).forEach(option => {
      option.setAttribute('aria-selected', option.dataset.countryCode === country?.code ? 'true' : 'false');
    });
  }

  function filterOptions() {
    const query = search.value.trim().toLocaleLowerCase();
    Array.from(list.children).forEach(option => {
      option.hidden = !option.dataset.searchText.includes(query);
    });
  }

  function positionMenu() {
    const rect = trigger.getBoundingClientRect();
    const menuWidth = Math.min(Math.max(rect.width, isPhone ? 250 : 280), window.innerWidth - 16);
    const maxMenuHeight = Math.min(320, window.innerHeight - 16);
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - menuWidth - 8));
    const availableBelow = window.innerHeight - rect.bottom - 8;
    const availableAbove = rect.top - 8;
    const openBelow = availableBelow >= availableAbove;
    const availableSpace = openBelow ? availableBelow : availableAbove;
    const menuHeight = Math.max(120, Math.min(maxMenuHeight, availableSpace - 4));
    const top = openBelow
      ? rect.bottom + 4
      : Math.max(8, rect.top - menuHeight - 4);
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    menu.style.width = `${menuWidth}px`;
    menu.style.maxHeight = `${menuHeight}px`;
  }

  function closePicker(returnFocus) {
    menu.classList.remove('open');
    trigger.setAttribute('aria-expanded', 'false');
    if (returnFocus) trigger.focus();
  }

  function openPicker() {
    document.querySelectorAll('.flag-picker-menu.open').forEach(openMenu => openMenu.classList.remove('open'));
    document.querySelectorAll('.flag-picker-trigger[aria-expanded="true"]').forEach(openTrigger => openTrigger.setAttribute('aria-expanded', 'false'));
    menu.classList.add('open');
    trigger.setAttribute('aria-expanded', 'true');
    search.value = '';
    filterOptions();
    positionMenu();
    search.focus();
  }

  COUNTRIES.forEach(country => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'flag-picker-option';
    option.setAttribute('role', 'option');
    option.tabIndex = -1;
    option.dataset.countryCode = country.code;
    option.dataset.searchText = `${country.name} ${country.code} ${country.dial}`.toLocaleLowerCase();
    option.append(createCountryFlag(country, false));
    const label = document.createElement('span');
    label.textContent = isPhone ? `${country.name} (${country.dial})` : country.name;
    option.appendChild(label);
    option.addEventListener('click', () => {
      const selectedIndex = Array.from(selectEl.options).findIndex(selectOption => selectOption.dataset.countryCode === country.code);
      if (selectedIndex < 0) return;
      selectEl.selectedIndex = selectedIndex;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      closePicker(true);
    });
    list.appendChild(option);
  });

  trigger.addEventListener('click', () => {
    if (menu.classList.contains('open')) closePicker(false);
    else openPicker();
  });
  search.addEventListener('input', filterOptions);
  search.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closePicker(true);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      list.querySelector('.flag-picker-option:not([hidden])')?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const visibleOptions = Array.from(list.children).filter(option => !option.hidden);
      visibleOptions[visibleOptions.length - 1]?.focus();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      list.querySelector('.flag-picker-option:not([hidden])')?.click();
    }
  });
  list.addEventListener('keydown', event => {
    const options = Array.from(list.querySelectorAll('.flag-picker-option:not([hidden])'));
    const index = options.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      closePicker(true);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      options[(index + direction + options.length) % options.length]?.focus();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      document.activeElement.click();
    }
  });
  menu.addEventListener('focusout', event => {
    if (!menu.contains(event.relatedTarget)) closePicker(false);
  });
  selectEl.addEventListener('change', refreshSelection);
  document.addEventListener('pointerdown', event => {
    if (!picker.contains(event.target) && !menu.contains(event.target)) closePicker(false);
  });
  window.addEventListener('resize', () => closePicker(false));
  window.addEventListener('scroll', event => {
    if (menu.classList.contains('open')) {
      if (menu.contains(event.target)) return;
      const rect = trigger.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) closePicker(false);
      else positionMenu();
    }
  }, true);

  refreshSelection();
  return { refresh: refreshSelection };
}

enhanceFlagPicker(document.getElementById('cf-country'), '— Select your country —', false);
enhanceFlagPicker(document.getElementById('cf-phone-code'), 'Select code', true);
enhanceFlagPicker(document.getElementById('rv-country'), '— Select your country —', false);
enhanceFlagPicker(document.getElementById('pm-country'), 'Select country', false);
enhanceFlagPicker(document.getElementById('pm-phone-code'), 'Select code', true);

['cf-dates', 'pm-dates'].forEach(id => {
  const input = document.getElementById(id);
  if (!input) return;

  input.addEventListener('input', () => {
    const digits = input.value.replace(/\D/g, '').slice(0, 8);
    if (digits.length > 4) {
      input.value = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length > 2) {
      input.value = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    } else {
      input.value = digits;
    }
  });
});

/* ════════════════════ VIDEO MODAL ════════════════════ */
const heroVideo = document.getElementById('heroVideo');
const heroAudio = document.getElementById('heroAudio');
const videoModal = document.getElementById('videoModal');

function openVideoModal() {
  videoModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  heroVideo.muted = true;
  heroVideo.loop = true;
  heroVideo.currentTime = 0;
  heroAudio.volume = 1;
  heroAudio.currentTime = 0;
  heroAudio.play().catch(() => {
    showToast('Could not start the soundtrack. Use its audio controls to play it.');
  });
}

function closeVideoModal() {
  videoModal.classList.remove('active');
  document.body.style.overflow = '';
  heroVideo.pause();
  heroVideo.currentTime = 0;
  heroAudio.pause();
  heroAudio.currentTime = 0;
}

heroAudio.addEventListener('play', () => {
  if (videoModal.classList.contains('active') && heroVideo.paused) {
    heroVideo.play().catch(() => {
      showToast('Could not start the video. Please try again.');
    });
  }
});
heroAudio.addEventListener('pause', () => heroVideo.pause());
heroAudio.addEventListener('ended', () => {
  heroVideo.pause();
  heroVideo.currentTime = 0;
});

videoModal.addEventListener('click', function(e) {
  if (e.target === this) closeVideoModal();
});

/* ════════════════════ SCROLL REVEAL ════════════════════ */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => observer.observe(el));

/* ════════════════════ TOAST ════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ════════════════════ BLOG MODAL ════════════════════ */
const blogs = {
  gorilla: {
    img: 'assets/images/gorilla.jpg',
    tag: 'Volcanoes National Park · Rwanda',
    title: 'Gorilla Trekking',
    content: `
      <p>Deep in the mist-draped slopes of the Virunga Mountains lies one of the world's most
      extraordinary wildlife encounters. Volcanoes National Park is home to more than a third of
      the world's surviving mountain gorillas — approximately 1,000 individuals — and Aheza Tours
      offers private, expert-guided treks to meet them face to face.</p>
      <h3>The Experience</h3>
      <p>Trek through dense bamboo forest and ancient hagenia woodland, guided by our certified
      rangers who know every gorilla family and their daily patterns. When you find them, you'll
      have a full hour — an hour that travellers consistently describe as life-changing — watching
      these gentle giants play, nurse their young, and move through their ancient habitat.</p>
      <h3>Practical Details</h3>
      <ul>
        <li>Permits: $1,500 per person (Aheza handles all booking)</li>
        <li>Duration: 3–8 hours depending on gorilla family location</li>
        <li>Fitness: Moderate — terrain can be steep and wet</li>
        <li>Group size: Maximum 8 trekkers per gorilla family per day</li>
        <li>Best months: June–September (dry season) and December–February</li>
      </ul>
      <h3>What Aheza Includes</h3>
      <ul>
        <li>Permit procurement and lodge bookings</li>
        <li>Return transfers from Kigali</li>
        <li>Certified English-speaking ranger guide</li>
        <li>Porter assistance (recommended)</li>
        <li>Park entry fees</li>
      </ul>
      <a class="blog-cta" href="#contact" onclick="closeBlog()">
        Enquire About Gorilla Trekking &#8594;
      </a>
    `
  },
  akagera: {
    img: 'assets/images/akagera.jpg',
    tag: 'Northern Province · Rwanda',
    title: 'Cultural Experience',
    content: `
      <p>Rwanda's culture is as breathtaking as its landscapes. In the shadow of the Virunga volcanoes,
      traditional Intore dance troupes perform a ceremony that has been passed down for centuries —
      a dramatic display of warrior dance, drumming, and storytelling that once welcomed kings and
      celebrated victories. Aheza brings you face to face with this living heritage.</p>
      <h3>The Intore Dance</h3>
      <p>"Intore" means "the chosen ones." Dancers wear flowing headdresses made from dried grass,
      resembling a lion's mane, and move with extraordinary energy — leaping, drumming, and chanting
      in perfect synchrony. It is one of the most visually spectacular cultural performances in East
      Africa.</p>
      <h3>What's Included</h3>
      <ul>
        <li>Live Intore dance performance with traditional drumming</li>
        <li>Visit to a local cultural village</li>
        <li>Traditional Rwandan craft demonstrations (basket weaving, pottery)</li>
        <li>Tasting of local banana beer and traditional cuisine</li>
        <li>Storytelling sessions with community elders</li>
      </ul>
      <h3>Where &amp; When</h3>
      <p>Cultural performances are typically arranged near Musanze, close to Volcanoes National Park —
      making this the perfect addition before or after a gorilla trek. Performances can also be
      arranged in Kigali and other regions on request.</p>
      <a class="blog-cta" href="#contact" onclick="closeBlog()">
        Add a Cultural Experience &#8594;
      </a>
    `
  },
  kivu: {
    img: 'assets/images/kivu_boat.jpg',
    tag: 'Western Province · Rwanda',
    title: 'Lake Kivu',
    content: `
      <p>Lake Kivu stretches 90 kilometres along Rwanda's western border with the Democratic Republic
      of Congo, its azure waters flanked by emerald hills and dotted with peaceful islands. It is one
      of Africa's Great Lakes and one of its most beautiful — and largely undiscovered.</p>
      <h3>What To Do</h3>
      <ul>
        <li>Boat cruises at sunset with cold Primus beer and fresh fish</li>
        <li>Island-hopping to Napoleon Island (home to thousands of fruit bats)</li>
        <li>Kayaking and paddleboarding on calm morning waters</li>
        <li>Visiting lakeside villages and local coffee farms</li>
        <li>Relaxing at boutique lakeshore lodges in Rubavu (Gisenyi) or Kibuye</li>
      </ul>
      <h3>Perfect Pairing</h3>
      <p>Lake Kivu pairs beautifully with Nyungwe Forest (3 hours south) or as a relaxing finale
      after the physical demands of gorilla trekking. Many Aheza guests spend 2–3 nights here to
      unwind after a busy Rwanda itinerary.</p>
      <a class="blog-cta" href="#contact" onclick="closeBlog()">
        Plan Your Lake Kivu Stay &#8594;
      </a>
    `
  },
  kigali: {
    img: 'assets/images/kigali1.jpg',
    tag: 'Kigali · Capital City',
    title: 'Kigali City Tour',
    content: `
      <p>Kigali is regularly ranked among Africa's cleanest, safest, and most forward-thinking cities.
      Walking its immaculate streets, visiting its world-class genocide memorial, tasting its vibrant
      food scene, and meeting its ambitious, welcoming people — Kigali is not just a gateway to Rwanda.
      It is a destination in itself.</p>
      <h3>Highlights</h3>
      <ul>
        <li>Kigali Genocide Memorial — a moving, essential visit</li>
        <li>Kimironko Market — colour, craft, and local life</li>
        <li>Inema Arts Center — Rwanda's most dynamic contemporary gallery</li>
        <li>Nyamirambo neighbourhood — mosques, street food, and culture</li>
        <li>Terrasse restaurant row in Kacyiru — rooftop views and cocktails</li>
      </ul>
      <h3>Aheza City Tours</h3>
      <p>Our half-day and full-day Kigali tours are led by local guides with deep personal connections
      to the city's history and present. We can combine a city tour with airport arrival or departure,
      or include it as a standalone day in any Rwanda itinerary.</p>
      <a class="blog-cta" href="#contact" onclick="closeBlog()">
        Add Kigali to Your Itinerary &#8594;
      </a>
    `
  },
  nyungwe: {
    img: 'assets/images/nyungwe.jpg',
    tag: 'Nyungwe National Park · Southern Rwanda',
    title: 'Nyungwe Forest',
    content: `
      <p>Nyungwe Forest is one of Africa's oldest and most biodiverse rainforests — 1,000 square
      kilometres of ancient montane forest in the hills of southern Rwanda. It is home to 13 primate
      species including chimpanzees and the acrobatic Angola colobus monkey, plus over 300 bird species.
      And then there's the canopy walkway.</p>
      <h3>The Canopy Walkway</h3>
      <p>Suspended 70 metres above the forest floor, Nyungwe's canopy walkway is among the most
      spectacular forest experiences in all of Africa. Walk above the treetops with views to the Congo
      rainforest and the distant hills of Burundi — an unforgettable perspective on one of the world's
      great ecosystems.</p>
      <h3>Primate Trekking</h3>
      <ul>
        <li>Chimpanzee tracking with expert tracker-guides (permit required)</li>
        <li>Colobus monkey group treks — troops of 300+ individuals</li>
        <li>L'Hoest's monkey, olive baboon, and grey-cheeked mangabey</li>
      </ul>
      <h3>Staying in Nyungwe</h3>
      <p>Aheza recommends staying one to two nights at lodges on the forest edge to allow for an
      early morning canopy walk and a full primate trekking day. It combines beautifully with
      Lake Kivu, just 1.5 hours away.</p>
      <a class="blog-cta" href="#contact" onclick="closeBlog()">
        Explore Nyungwe Forest &#8594;
      </a>
    `
  },
  akageraSafari: {
    img: 'assets/images/Screenshot 2026-12-12 085745.png',
    tag: 'Akagera National Park · Eastern Rwanda',
    title: 'Akagera Safari',
    content: `
      <p>Akagera National Park is one of Africa's great conservation comeback stories. Once devastated,
      the park has been transformed into a thriving Big Five destination — lions and rhinos were
      reintroduced, elephants roam freely, and the vast savanna and lakeside wetlands now burst with
      wildlife. This is Rwanda's only savanna park, and it's spectacular.</p>
      <h3>Wildlife You'll See</h3>
      <ul>
        <li>The Big Five: lion, leopard, elephant, buffalo, and black rhino</li>
        <li>Giraffe, zebra, hippo, crocodile, and over 500 bird species</li>
        <li>Rare antelope including roan, sable, and eland</li>
      </ul>
      <h3>Safari Options</h3>
      <p>Aheza offers full-day and multi-day Akagera experiences including game drives at dawn and
      dusk (when predators are most active), boat safaris on Lake Ihema, and night drives by special
      arrangement. We stay at premium lodges within or adjacent to the park.</p>
      <h3>Getting There</h3>
      <p>Akagera is approximately 2.5 hours from Kigali. Aheza provides comfortable 4×4 transfers
      with a naturalist guide throughout.</p>
      <a class="blog-cta" href="#contact" onclick="closeBlog()">
        Book Your Akagera Safari &#8594;
      </a>
    `
  }
};

function openBlog(key) {
  const b = blogs[key];
  if (!b) return;
  document.getElementById('blogHeroImg').src = b.img;
  document.getElementById('blogHeroImg').alt = b.title;
  document.getElementById('blogBody').innerHTML = `
    <span class="blog-tag">${b.tag}</span>
    <h2>${b.title}</h2>
    ${b.content}
  `;
  document.getElementById('blogModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeBlog() {
  document.getElementById('blogModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('blogModal').addEventListener('click', function(e) {
  if (e.target === this) closeBlog();
});

/* ════════════════════ ABOUT MODAL ════════════════════ */
function openAboutModal() {
  document.getElementById('aboutModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeAboutModal() {
  document.getElementById('aboutModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('aboutModal').addEventListener('click', function(e) {
  if (e.target === this) closeAboutModal();
});

/* ════════════════════ GALLERY STRIP ════════════════════ */
const galleryImages = [
  { src: 'assets/images/gorilla.jpg',    alt: 'Mountain gorilla, Volcanoes National Park' },
  { src: 'assets/images/akagera.jpg',   alt: 'Traditional Intore dance performance, Rwanda' },
  { src: 'assets/images/kivu_boat.jpg', alt: 'Boat on Lake Kivu' },
  { src: 'assets/images/kigali1.jpg',   alt: 'Kigali city skyline' },
  { src: 'assets/images/kigali2.jpg',   alt: 'Kigali at dusk' },
  { src: 'assets/images/kigali3.jpg',   alt: 'Kigali streets' },
  { src: 'assets/images/kigali4.jpg',   alt: 'Kigali modern district' },
  { src: 'assets/images/kivu2.jpg',     alt: 'Lake Kivu shoreline' },
  { src: 'assets/images/nyungwe.jpg',   alt: 'Nyungwe canopy walkway' },
  { src: 'assets/images/landscape.jpg', alt: 'Rwanda thousand hills landscape' },
];

function buildGallery() {
  const strip = document.getElementById('galleryStrip');
  // Double for seamless loop
  [...galleryImages, ...galleryImages].forEach(({ src, alt }) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    img.addEventListener('click', () => openLightbox(src, alt));
    strip.appendChild(img);
  });
}
buildGallery();

/* ════════════════════ LIGHTBOX ════════════════════ */
function openLightbox(src, alt) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lbImg').src = src;
  document.getElementById('lbImg').alt = alt;
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeBlog();
    closeAboutModal();
    closeLightbox();
    closePlanModal();
    closeVideoModal();
    document.body.style.overflow = '';
  }
});

/* ════════════════════ REVIEWS ════════════════════ */
let userRating = 0;

// Paste your Google Apps Script Web App URL here (see GOOGLE_SHEETS_REVIEWS_SETUP.md)
const REVIEWS_API_URL = 'https://script.google.com/macros/s/AKfycbzx29uFncewY8w38eFc-iK0AebHsSlAOqKWcpIJR7Er6NnOLxugPjQjlHkflm9Svc6-pg/exec';

function setStars(n) {
  userRating = n;
  document.querySelectorAll('#starRow button').forEach((btn, i) => {
    btn.classList.toggle('active', i < n);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function updatePositiveReviewCount(reviews) {
  const positiveReviews = Array.isArray(reviews)
    ? reviews.filter(review => AhezaFormLogic.getReviewRating(AhezaFormLogic.getReviewField(review, 'stars')) >= 3).length
    : 0;
  const count = 100 + positiveReviews;
  const countEl = document.getElementById('positiveReviewCount');
  if (countEl) countEl.textContent = `${count}+`;
}

function renderReviews(reviews) {
  const grid = document.getElementById('reviewGrid');
  updatePositiveReviewCount(reviews);

  if (!Array.isArray(reviews)) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:2rem;color:rgba(255,255,255,.4);font-size:.85rem">
        Couldn't load reviews right now. Please refresh the page.
      </div>`;
    return;
  }

  if (reviews.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:2rem;color:rgba(255,255,255,.5);font-size:.9rem">
        Be the first to share your Aheza experience below.
      </div>`;
    return;
  }

  grid.innerHTML = reviews.map(review => {
    if (!review || typeof review !== 'object') {
      return `
        <div class="review-card">
          <p class="review-text">This review couldn't be displayed.</p>
        </div>`;
    }

    const rating = AhezaFormLogic.getReviewRating(AhezaFormLogic.getReviewField(review, 'stars'));
    const stars = rating === null
      ? '<span aria-label="Rating unavailable">Rating unavailable</span>'
      : `${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}`;
    const text = AhezaFormLogic.getReviewField(review, 'text');
    const name = AhezaFormLogic.getReviewField(review, 'name');
    const country = AhezaFormLogic.getReviewField(review, 'country');
    const experience = AhezaFormLogic.getReviewField(review, 'experience');

    return `
      <div class="review-card">
        <div class="review-stars">${stars}</div>
        <p class="review-text">"${escapeHtml(text || '')}"</p>
        <div class="review-author">${escapeHtml(name || 'Traveller')}</div>
        <div class="review-country">${escapeHtml(country || 'Traveller')} · ${escapeHtml(experience || 'Rwanda Experience')}</div>
      </div>`;
  }).join('');
}

async function loadReviews() {
  const grid = document.getElementById('reviewGrid');

  if (!REVIEWS_API_URL || REVIEWS_API_URL.includes('PASTE_YOUR')) {
    updatePositiveReviewCount([]);
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:2rem;color:rgba(255,255,255,.4);font-size:.85rem">
        Reviews are not yet connected. See GOOGLE_SHEETS_REVIEWS_SETUP.md to enable live guest reviews.
      </div>`;
    return;
  }

  grid.innerHTML = `
    <div style="grid-column:1/-1;text-align:center;padding:2rem;color:rgba(255,255,255,.4);font-size:.85rem">
      Loading reviews…
    </div>`;

  try {
    const res = await fetch(REVIEWS_API_URL);
    const data = await res.json();
    if (data.success) {
      renderReviews(data.reviews);
    } else {
      renderReviews([]);
    }
  } catch (err) {
    updatePositiveReviewCount([]);
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:2rem;color:rgba(255,255,255,.4);font-size:.85rem">
        Couldn't load reviews right now. Please refresh the page.
      </div>`;
  }
}

loadReviews();

async function submitReview() {
  const name    = document.getElementById('rv-name').value.trim();
  const country = document.getElementById('rv-country').value.trim();
  const exp     = document.getElementById('rv-exp').value;
  const text    = document.getElementById('rv-text').value.trim();

  if (!name || !text || !userRating) {
    showToast('Please fill in your name, review, and rating ★');
    return;
  }

  if (!REVIEWS_API_URL || REVIEWS_API_URL.includes('PASTE_YOUR')) {
    showToast('Reviews aren\'t connected yet — see setup guide');
    return;
  }

  const btn = document.querySelector('.review-form-wrap .btn-gold');
  const originalText = btn.textContent;
  btn.textContent = 'Submitting…';
  btn.disabled = true;

  const review = {
    stars: userRating,
    text,
    name,
    country: country || 'Traveller',
    experience: exp || 'Rwanda Experience'
  };

  try {
    await fetch(REVIEWS_API_URL, {
      method: 'POST',
      mode: 'no-cors', // Apps Script web apps don't return CORS headers by default
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(review)
    });

    // no-cors means we can't read the response, so assume success and refresh
    document.getElementById('rv-name').value = '';
    setFlagPickerValue(document.getElementById('rv-country'), '');
    document.getElementById('rv-exp').value = '';
    document.getElementById('rv-text').value = '';
    setStars(0);

    showToast('Thank you for your review.');
    setTimeout(loadReviews, 1200); // give the sheet a moment to update
  } catch (err) {
    showToast('Couldn\'t submit — please check your connection and try again');
  } finally {
    btn.textContent = originalText;
    btn.disabled = false;
  }
}

/* ════════════════════ CONTACT FORM ════════════════════ */
const { isValidEmail, isValidTravelDate, isValidPeopleCount, toggleSelection } = AhezaFormLogic;

function validateRequiredFields(fields) {
  for (const [id, label] of fields) {
    const field = document.getElementById(id);
    if (!field || !field.value.trim()) {
      showToast(`Please complete ${label}`);
      const pickerTrigger = field?.closest('.flag-picker')?.querySelector('.flag-picker-trigger');
      (pickerTrigger || field)?.focus();
      return false;
    }
  }
  return true;
}

function setFlagPickerValue(selectEl, value) {
  selectEl.value = value;
  selectEl.dispatchEvent(new Event('change', { bubbles: true }));
}

function resetSendButton(btn, text) {
  if (text) btn.textContent = text;
  btn.disabled = false;
}

function showEmailSendError(error) {
  console.error('EmailJS enquiry error:', error);
  showToast(AhezaFormLogic.getEmailSendErrorMessage(error?.status));
}

let lastEnquirySentAt = 0;

function passSpamAndAbuseChecks(honeypotId) {
  const honeypot = document.getElementById(honeypotId);
  if (AhezaFormLogic.isHoneypotFilled(honeypot?.value)) return false;

  const now = Date.now();
  if (AhezaFormLogic.isEnquiryRateLimited(lastEnquirySentAt, now)) {
    showToast('Please wait 30 seconds before sending another enquiry');
    return false;
  }
  return true;
}

function markEnquirySent() {
  lastEnquirySentAt = Date.now();
}

let contactSelectedExperiences = [];

function toggleContactExp(btn) {
  const val = btn.dataset.val;
  contactSelectedExperiences = toggleSelection(contactSelectedExperiences, val);
  const isSelected = contactSelectedExperiences.includes(val);
  btn.classList.toggle('selected', isSelected);
  btn.setAttribute('aria-pressed', String(isSelected));
  document.getElementById('cfExpClear').disabled = contactSelectedExperiences.length === 0;
}

function clearContactExperiences() {
  contactSelectedExperiences = [];
  document.querySelectorAll('#cfExpGrid .selected').forEach(button => {
    button.classList.remove('selected');
    button.setAttribute('aria-pressed', 'false');
  });
  document.getElementById('cfExpClear').disabled = true;
}

function submitContact() {
  const name       = document.getElementById('cf-name').value.trim();
  const email      = document.getElementById('cf-email').value.trim();
  const country    = document.getElementById('cf-country').value;
  const phoneCode  = document.getElementById('cf-phone-code').value;
  const phoneNum   = document.getElementById('cf-phone').value.trim();
  const travelType = document.getElementById('cf-travel-type').value;
  const travelStyle = document.getElementById('cf-travel-style').value;
  const dates      = document.getElementById('cf-dates').value.trim();
  const num        = document.getElementById('cf-num').value.trim();
  const msg        = document.getElementById('cf-msg').value.trim();

  if (!validateRequiredFields([
    ['cf-name', 'your name'],
    ['cf-email', 'your email address'],
    ['cf-country', 'your country'],
    ['cf-phone-code', 'your phone country code'],
    ['cf-phone', 'your phone number'],
    ['cf-travel-type', 'how you are travelling'],
    ['cf-travel-style', 'your preferred travel style'],
    ['cf-dates', 'your travel dates'],
    ['cf-num', 'the number of people']
  ])) {
    return;
  }

  if (contactSelectedExperiences.length === 0) {
    showToast('Please select at least one experience');
    document.querySelector('#cfExpGrid .plan-exp-btn')?.focus();
    return;
  }

  if (!isValidEmail(email)) {
    showToast('Please enter a valid email address');
    document.getElementById('cf-email').focus();
    return;
  }

  if (!isValidTravelDate(dates)) {
    showToast('Enter a valid travel date as DD/MM/YYYY');
    document.getElementById('cf-dates').focus();
    return;
  }

  if (!isValidPeopleCount(num)) {
    showToast('Number of people must be at least 1');
    document.getElementById('cf-num').focus();
    return;
  }

  if (typeof emailjs === 'undefined') {
    showToast('Email service could not load — please refresh and try again');
    return;
  }

  if (!passSpamAndAbuseChecks('cf-website')) {
    return;
  }

  const fullPhone = phoneNum ? `${phoneCode} ${phoneNum}` : 'Not provided';

  const btn = document.querySelector('#contact .form-submit');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  emailjs.send(
    'service_hs298m6',
    'template_smbl3ui',
    {
      from_name:     name,
      from_email:    email,
      reply_to:      email,
      // These aliases are used by the linked EmailJS auto-reply and contact settings.
      name:          name,
      email:         email,
      title:         contactSelectedExperiences.join(', ') || travelType || 'Website enquiry',
      time:          new Date().toLocaleString(),
      country:       country || 'Not specified',
      phone:         fullPhone,
      experience:    contactSelectedExperiences.join(', '),
      travel_type:   travelType || 'Not specified',
      travel_style:  travelStyle || 'Not specified',
      travel_dates:  dates || 'Not specified',
      num_people:    num || 'Not specified',
      message:       msg || '(No message)'
    }
  ).then(() => {
    showToast('Enquiry sent. We\'ll be in touch within 24 hours.');
    document.getElementById('cf-name').value = '';
    document.getElementById('cf-email').value = '';
    setFlagPickerValue(document.getElementById('cf-country'), '');
    document.getElementById('cf-phone').value = '';
    clearContactExperiences();
    document.getElementById('cf-travel-type').value = '';
    document.getElementById('cf-travel-style').value = '';
    document.getElementById('cf-dates').value = '';
    document.getElementById('cf-num').value = '';
    document.getElementById('cf-msg').value = '';
    resetSendButton(btn, 'Send Enquiry');
    markEnquirySent();
  }).catch((error) => {
    showEmailSendError(error);
    resetSendButton(btn, 'Send Enquiry');
  });
}

/* ════════════════════ PLAN MODAL ════════════════════ */
let selectedExperiences = [];

function toggleExp(btn) {
  const val = btn.dataset.val;
  selectedExperiences = toggleSelection(selectedExperiences, val);
  btn.classList.toggle('selected', selectedExperiences.includes(val));
}

function openPlanModal() {
  document.getElementById('planModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePlanModal() {
  document.getElementById('planModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.getElementById('planModal').addEventListener('click', function(e) {
  if (e.target === this) closePlanModal();
});

function submitPlanModal() {
  const name      = document.getElementById('pm-name').value.trim();
  const email     = document.getElementById('pm-email').value.trim();
  const country   = document.getElementById('pm-country').value;
  const phoneCode = document.getElementById('pm-phone-code').value;
  const phoneNum  = document.getElementById('pm-phone').value.trim();
  const type      = document.getElementById('pm-type').value;
  const style     = document.getElementById('pm-style').value;
  const dates     = document.getElementById('pm-dates').value.trim();
  const num       = document.getElementById('pm-num').value.trim();
  const msg       = document.getElementById('pm-msg').value.trim();

  if (!validateRequiredFields([
    ['pm-name', 'your name'],
    ['pm-email', 'your email address'],
    ['pm-country', 'your country'],
    ['pm-phone-code', 'your phone country code'],
    ['pm-phone', 'your phone number'],
    ['pm-type', 'how you are travelling'],
    ['pm-style', 'your preferred travel style'],
    ['pm-dates', 'your travel dates'],
    ['pm-num', 'the number of people']
  ])) {
    return;
  }

  if (selectedExperiences.length === 0) {
    showToast('Please select at least one experience');
    document.querySelector('#planExpGrid .plan-exp-btn')?.focus();
    return;
  }

  if (!isValidEmail(email)) {
    showToast('Please enter a valid email address');
    document.getElementById('pm-email').focus();
    return;
  }

  if (!isValidTravelDate(dates)) {
    showToast('Enter a valid travel date as DD/MM/YYYY');
    document.getElementById('pm-dates').focus();
    return;
  }

  if (!isValidPeopleCount(num)) {
    showToast('Number of people must be at least 1');
    document.getElementById('pm-num').focus();
    return;
  }

  if (typeof emailjs === 'undefined') {
    showToast('Email service could not load — please refresh and try again');
    return;
  }

  if (!passSpamAndAbuseChecks('pm-website')) return;

  const fullPhone = phoneNum ? `${phoneCode} ${phoneNum}` : 'Not provided';

  const btn = document.getElementById('planSubmitBtn');
  btn.textContent = 'Sending…';
  btn.disabled = true;

  emailjs.send(
    'service_hs298m6',
    'template_smbl3ui',
    {
      from_name:     name,
      from_email:    email,
      reply_to:      email,
      // These aliases are used by the linked EmailJS auto-reply and contact settings.
      name:          name,
      email:         email,
      title:         selectedExperiences.join(', ') || type || 'Website enquiry',
      time:          new Date().toLocaleString(),
      country:       country || 'Not specified',
      phone:         fullPhone,
      experience:    selectedExperiences.join(', ') || 'Not specified',
      travel_type:   type || 'Not specified',
      travel_style:  style || 'Not specified',
      travel_dates:  dates || 'Not specified',
      num_people:    num || 'Not specified',
      message:       msg || '(No message)'
    }
  ).then(() => {
    showToast('Enquiry sent. We\'ll be in touch within 24 hours.');
    closePlanModal();
    document.getElementById('pm-name').value = '';
    document.getElementById('pm-email').value = '';
    setFlagPickerValue(document.getElementById('pm-country'), '');
    document.getElementById('pm-phone').value = '';
    document.getElementById('pm-type').value = '';
    document.getElementById('pm-style').value = '';
    document.getElementById('pm-dates').value = '';
    document.getElementById('pm-num').value = '';
    document.getElementById('pm-msg').value = '';
    selectedExperiences = [];
    document.querySelectorAll('#planExpGrid .selected').forEach(btn => btn.classList.remove('selected'));
    btn.textContent = 'Send Enquiry';
    btn.disabled = false;
    markEnquirySent();
  }).catch((error) => {
    showEmailSendError(error);
    btn.textContent = 'Send Enquiry';
    btn.disabled = false;
  });
}
