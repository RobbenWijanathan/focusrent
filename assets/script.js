// Sample rental prices. Product specifications and image sources are in references.txt.
const products = [
  { id: 'alexa-35', name: 'ARRI ALEXA 35', brand: 'ARRI', category: 'cinema', image: 'alexa-35.webp', price: 7000000, description: 'Super 35 body with ARRI REVEAL color science.', specs: ['4.6K Super 35', '17 stops', 'LPL mount'] },
  { id: 'canon-c50', name: 'Canon EOS C50', brand: 'Canon', category: 'cinema', image: 'canon-c50.webp', price: 550000, description: 'Compact full-frame body with internal RAW recording.', specs: ['7K RAW up to 60p', 'Full frame', 'RF mount'] },
  { id: 'burano', name: 'Sony BURANO', brand: 'Sony', category: 'cinema', image: 'burano.webp', price: 3500000, description: 'Built-in stabilization and electronic variable ND.', specs: ['8.6K full frame', '16 stops', 'PL / E mount'] },
  { id: 'fx6', name: 'Sony FX6', brand: 'Sony', category: 'cinema', image: 'fx6.webp', price: 1000000, description: 'Lightweight body with variable ND for location work.', specs: ['4K up to 120 fps', 'Full frame', 'E mount'] },
  { id: 'fx3a', name: 'Sony FX3A', brand: 'Sony', category: 'cinema', image: 'fx3a.webp', price: 650000, description: 'Active cooling in a small body. Handy for tight spaces.', specs: ['4K up to 120 fps', 'Full frame', 'E mount'] },
  { id: 'pocket-6k-pro', name: 'Blackmagic Pocket 6K Pro', brand: 'Blackmagic Design', category: 'cinema', image: 'pocket-6k-pro.webp', price: 700000, description: 'Built-in ND filters and a bright, tilting screen.', specs: ['6K up to 50 fps', '13 stops', 'EF mount'] },
  { id: 'pocket-6k-g2', name: 'Blackmagic Pocket 6K G2', brand: 'Blackmagic Design', category: 'cinema', image: 'pocket-6k-g2.webp', price: 550000, description: 'Blackmagic RAW with a tilting five-inch screen.', specs: ['6K up to 50 fps', '13 stops', 'EF mount'] },
  { id: 'gopro-13', name: 'GoPro HERO13 Black', brand: 'GoPro', category: 'digital', image: 'gopro-13.webp', price: 350000, description: 'Stabilized point-of-view footage in a pocket-sized body.', specs: ['5.3K up to 60 fps', '4K up to 120 fps', 'HyperSmooth 6.0'] },
  { id: 'vespid', name: 'DZOFilm VESPID prime set', brand: 'DZOFilm', category: 'lens', image: 'vespid.webp', price: 1800000, description: 'Matched primes: 25, 35, 50, 75, 100, and 125mm.', specs: ['6 lenses · T2.1', 'Full-frame coverage', 'PL mount'] },
  { id: 'cooke-sp3', name: 'Cooke SP3 prime set', brand: 'Cooke', category: 'lens', image: 'cooke-sp3.webp', price: 2500000, description: 'Matched primes: 25, 32, 50, 75, and 100mm.', specs: ['5 lenses · T2.4', 'Full-frame coverage', 'E mount'] },
  { id: 'canon-sumire', name: 'Canon Sumire 24mm', brand: 'Canon', category: 'lens', image: 'canon-sumire.webp', price: 700000, description: 'A warm, gentle rendering, especially wide open.', specs: ['24mm · T1.5', 'Full-frame coverage', 'PL mount'] },
  { id: 'zeiss-cp3', name: 'ZEISS CP.3 XD 18mm', brand: 'Zeiss', category: 'lens', image: 'zeiss-cp3.webp', price: 650000, description: 'Manual-focus wide prime with lens data output.', specs: ['18mm · T2.9', 'Full-frame coverage', 'PL mount'] },
  { id: 'insta-x5', name: 'Insta360 X5', brand: 'Insta360', category: 'digital', image: 'insta-x5.webp', price: 400000, description: 'Shoot in 360 degrees. Choose the frame later.', specs: ['8K 360° up to 30 fps', 'Dual 1/1.28-inch sensors', 'FlowState stabilization'] },
  { id: 'pocket-4k', name: 'Blackmagic Pocket 4K', brand: 'Blackmagic Design', category: 'cinema', image: 'pocket-4k.webp', price: 400000, description: 'A small digital film body for lightweight rigs.', specs: ['DCI 4K up to 60 fps', '4/3 sensor', 'MFT mount'] }
];

function rupiah(value) {
  return 'Rp ' + value.toLocaleString('id-ID');
}

function findProduct(id) {
  return products.find(function (product) { return product.id === id; });
}

// Use Jakarta's calendar date, even when the visitor is in another time zone.
function todayInJakarta() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(new Date());
  let year = '', month = '', day = '';
  parts.forEach(function (part) {
    if (part.type === 'year') year = part.value;
    if (part.type === 'month') month = part.value;
    if (part.type === 'day') day = part.value;
  });
  return year + '-' + month + '-' + day;
}

function digitsOnly(value) {
  if (value.length === 0) return false;
  for (let i = 0; i < value.length; i++) {
    if (value[i] < '0' || value[i] > '9') return false;
  }
  return true;
}

function validDate(value) {
  if (value.length !== 10 || value[4] !== '-' || value[7] !== '-') return false;
  if (!digitsOnly(value.slice(0, 4) + value.slice(5, 7) + value.slice(8, 10))) return false;
  const date = new Date(value + 'T12:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function displayDate(value) {
  return new Date(value + 'T12:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
  });
}

function formatDuration(days) {
  if (days % 7 === 0) return days / 7 + (days === 7 ? ' week' : ' weeks');
  return days + (days === 1 ? ' day' : ' days');
}

document.addEventListener('DOMContentLoaded', function () {
  const pageParameters = new URLSearchParams(window.location.search);
  const headerSearch = document.getElementById('search');
  headerSearch.value = pageParameters.get('q') || '';

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');
  const equipmentMenu = document.getElementById('equipment-menu');
  menuButton.addEventListener('click', function () {
    const open = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.textContent = open ? 'Close −' : 'Menu +';
  });
  document.addEventListener('click', function (event) {
    if (!equipmentMenu.contains(event.target)) equipmentMenu.open = false;
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && equipmentMenu.open) {
      equipmentMenu.open = false;
      equipmentMenu.querySelector('summary').focus();
    }
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = 'Menu +';
      menuButton.focus();
    }
  });

  const featured = document.getElementById('featured-products');
  if (featured) {
    ['alexa-35', 'canon-c50', 'fx6', 'zeiss-cp3'].forEach(function (id) {
      const product = findProduct(id);
      featured.innerHTML += `<a class="featured-product" href="booking.html?equipment=${product.id}" aria-label="Book ${product.name}">
        <div class="featured-image"><img src="assets/${product.image}" alt="${product.name}" loading="lazy"></div>
        <h3>${product.name}</h3><p class="rate">${rupiah(product.price)} <span>/ day</span></p></a>`;
    });
  }

  const productList = document.getElementById('product-list');
  if (productList) {
    const category = pageParameters.get('category');
    let selectedCategory = ['cinema', 'digital', 'lens'].includes(category) ? category : 'all';
    const search = document.getElementById('search');
    const filters = document.querySelectorAll('.filter-button');
    const brandFilter = document.getElementById('brand-filter');
    const brands = [];
    products.forEach(function (product) {
      if (!brands.includes(product.brand)) brands.push(product.brand);
    });
    brands.sort().forEach(function (brand) {
      const option = document.createElement('option');
      option.value = brand;
      option.textContent = brand;
      brandFilter.appendChild(option);
    });
    if (brands.includes(pageParameters.get('brand'))) brandFilter.value = pageParameters.get('brand');
    filters.forEach(function (filter) {
      filter.setAttribute('aria-pressed', String(filter.dataset.category === selectedCategory));
    });
    function renderCatalogue() {
      const query = search.value.trim().toLowerCase();
      let count = 0;
      productList.innerHTML = '';
      products.forEach(function (product) {
        const searchable = (product.name + ' ' + product.brand + ' ' + product.specs.join(' ')).toLowerCase();
        if ((selectedCategory === 'all' || product.category === selectedCategory) && (brandFilter.value === 'all' || product.brand === brandFilter.value) && searchable.includes(query)) {
          count++;
          productList.innerHTML += `<article class="product-card">
            <div class="product-image"><img src="assets/${product.image}" alt="${product.name}" loading="lazy"></div>
            <div class="product-info"><h2>${product.name}</h2>
            <p class="product-specs">${product.specs.join(' &bull; ')}</p>
            <details class="product-details"><summary>Details</summary><p class="product-description">${product.description}</p></details>
            <div class="product-bottom"><p class="rate">${rupiah(product.price)} <span>/ day</span></p><a class="button" href="booking.html?equipment=${product.id}" aria-label="Book ${product.name}">Book</a></div></div></article>`;
        }
      });
      document.getElementById('result-count').textContent = count + (count === 1 ? ' item' : ' items');
      document.getElementById('empty-state').hidden = count > 0;
    }
    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        selectedCategory = button.dataset.category;
        filters.forEach(function (filter) { filter.setAttribute('aria-pressed', String(filter === button)); });
        renderCatalogue();
      });
    });
    search.addEventListener('input', renderCatalogue);
    brandFilter.addEventListener('change', renderCatalogue);
    document.querySelector('.header-search').addEventListener('submit', function (event) {
      event.preventDefault();
      renderCatalogue();
    });
    document.getElementById('clear-filters').addEventListener('click', function () {
      selectedCategory = 'all';
      brandFilter.value = 'all';
      search.value = '';
      filters.forEach(function (filter) { filter.setAttribute('aria-pressed', String(filter.dataset.category === 'all')); });
      renderCatalogue();
      search.focus();
    });
    renderCatalogue();
  }

  const form = document.getElementById('booking-form');
  if (form) {
    const equipment = document.getElementById('equipment');
    const duration = document.getElementById('duration');
    const rentalDate = document.getElementById('rental-date');
    const status = document.getElementById('form-status');
    const fieldIds = ['full-name', 'phone', 'equipment', 'rental-date', 'duration', 'terms'];
    let submitted = false;

    products.forEach(function (product) {
      const option = document.createElement('option');
      option.value = product.id;
      option.textContent = product.name + ' — ' + rupiah(product.price) + ' / day';
      equipment.appendChild(option);
    });
    const selected = new URLSearchParams(window.location.search).get('equipment');
    if (findProduct(selected)) equipment.value = selected;
    rentalDate.min = todayInJakarta();

    function updateEstimate() {
      const product = findProduct(equipment.value);
      const days = Number(duration.value);
      const validDays = digitsOnly(duration.value) && Number.isInteger(days) && days >= 1 && days <= 30;
      const dateIsValid = validDate(rentalDate.value) && rentalDate.value >= todayInJakarta();
      const image = document.getElementById('estimate-image');
      document.getElementById('estimate-empty').hidden = Boolean(product);
      image.hidden = !product;
      if (product) {
        image.src = 'assets/' + product.image;
        image.alt = product.name;
      } else {
        image.removeAttribute('src');
        image.alt = '';
      }
      document.getElementById('estimate-name').textContent = product ? product.name : '';
      document.getElementById('estimate-name').hidden = !product;
      document.getElementById('booking-product').textContent = product ? product.name : 'Booking';
      document.getElementById('daily-rate').textContent = product ? rupiah(product.price) : '—';
      document.getElementById('summary-duration').textContent = validDays ? formatDuration(days) : '-';
      document.getElementById('summary-date').textContent = dateIsValid ? displayDate(rentalDate.value) : 'Select a date';
      document.getElementById('estimated-total').textContent = product && validDays ? rupiah(product.price * days) : '—';
      let returnDate = '—';
      if (validDays && dateIsValid) {
        const end = new Date(rentalDate.value + 'T12:00:00Z');
        end.setUTCDate(end.getUTCDate() + days);
        returnDate = displayDate(end.toISOString().slice(0, 10));
      }
      document.getElementById('return-date').textContent = returnDate;
    }

    // Six explicit validation rules; no regular expressions or native validity checks.
    function validateField(id) {
      const field = document.getElementById(id);
      let message = '';
      if (id === 'full-name' && field.value.trim().length === 0) message = 'Please enter your full name.';
      if (id === 'phone' && (!digitsOnly(field.value) || field.value.length < 10 || field.value.length > 15)) message = 'Enter 10–15 digits, without spaces, letters, or symbols.';
      if (id === 'equipment' && !findProduct(field.value)) message = 'Please select a piece of equipment.';
      if (id === 'rental-date' && (!validDate(field.value) || field.value < todayInJakarta())) message = 'Choose today or a future date in Jakarta.';
      if (id === 'duration' && (!digitsOnly(field.value) || !Number.isInteger(Number(field.value)) || Number(field.value) < 1 || Number(field.value) > 30)) message = 'Enter a whole number from 1 to 30 days.';
      if (id === 'terms' && !field.checked) message = 'Please accept the Terms & Conditions to continue.';
      document.getElementById(id + '-error').textContent = message;
      field.setAttribute('aria-invalid', String(message !== ''));
      return message === '';
    }

    fieldIds.forEach(function (id) {
      const field = document.getElementById(id);
      field.addEventListener('input', function () {
        status.hidden = true;
        if (submitted) validateField(id);
        updateEstimate();
      });
      field.addEventListener('change', function () {
        status.hidden = true;
        if (submitted) validateField(id);
        updateEstimate();
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      submitted = true;
      status.hidden = true;
      rentalDate.min = todayInJakarta();
      let firstError = null;
      fieldIds.forEach(function (id) {
        if (!validateField(id) && firstError === null) firstError = document.getElementById(id);
      });
      if (firstError) {
        firstError.focus();
        return;
      }
      const product = findProduct(equipment.value);
      const days = Number(duration.value);
      document.getElementById('confirmation-text').textContent = document.getElementById('full-name').value.trim() + ', your request is for ' + product.name + ' from ' + displayDate(rentalDate.value) + ' for ' + formatDuration(days) + '. Estimated cost: ' + rupiah(product.price * days) + '.';
      updateEstimate();
      status.hidden = false;
      status.focus();
    });

    document.getElementById('new-booking').addEventListener('click', function () {
      form.reset();
      submitted = false;
      status.hidden = true;
      fieldIds.forEach(function (id) {
        document.getElementById(id + '-error').textContent = '';
        document.getElementById(id).removeAttribute('aria-invalid');
      });
      rentalDate.min = todayInJakarta();
      updateEstimate();
      document.getElementById('full-name').focus();
    });
    updateEstimate();
  }
});
