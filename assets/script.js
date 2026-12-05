// Equipment available for rent

const products = [
  {
    id: 'fx6',
    name: 'Sony FX6',
    brand: 'Sony',
    category: 'cinema',
    image: 'fx6.webp',
    price: 1000000,
    description: 'Lightweight body with variable ND for location work.',
    specs: ['4K up to 120 fps', 'Full frame', 'E mount']
  },

  {
    id: 'pocket-6k-pro',
    name: 'Blackmagic Pocket 6K Pro',
    brand: 'Blackmagic Design',
    category: 'cinema',
    image: 'pocket-6k-pro.webp',
    price: 700000,
    description: 'Built-in ND filters and a bright, tilting screen.',
    specs: ['6K up to 50 fps', '13 stops', 'EF mount']
  },

  {
    id: 'canon-c50',
    name: 'Canon EOS C50',
    brand: 'Canon',
    category: 'cinema',
    image: 'canon-c50.webp',
    price: 550000,
    description: 'Compact full-frame body with internal RAW recording.',
    specs: ['7K RAW up to 60p', 'Full frame', 'RF mount']
  },

  {
    id: 'alexa-35',
    name: 'ARRI ALEXA 35',
    brand: 'ARRI',
    category: 'cinema',
    image: 'alexa-35.webp',
    price: 7000000,
    description: 'Super 35 body with ARRI REVEAL color science.',
    specs: ['4.6K Super 35', '17 stops', 'LPL mount']
  },

  {
    id: 'fx3a',
    name: 'Sony FX3A',
    brand: 'Sony',
    category: 'cinema',
    image: 'fx3a.webp',
    price: 650000,
    description: 'Active cooling in a small body. Handy for tight spaces.',
    specs: ['4K up to 120 fps', 'Full frame', 'E mount']
  },

  {
    id: 'burano',
    name: 'Sony BURANO',
    brand: 'Sony',
    category: 'cinema',
    image: 'burano.webp',
    price: 3500000,
    description: 'Built-in stabilization and electronic variable ND.',
    specs: ['8.6K full frame', '16 stops', 'PL / E mount']
  },

  {
    id: 'pocket-4k',
    name: 'Blackmagic Pocket 4K',
    brand: 'Blackmagic Design',
    category: 'cinema',
    image: 'pocket-4k.webp',
    price: 400000,
    description: 'A small digital film body for lightweight rigs.',
    specs: ['DCI 4K up to 60 fps', '4/3 sensor', 'MFT mount']
  },

  {
    id: 'pocket-6k-g2',
    name: 'Blackmagic Pocket 6K G2',
    brand: 'Blackmagic Design',
    category: 'cinema',
    image: 'pocket-6k-g2.webp',
    price: 550000,
    description: 'Blackmagic RAW with a tilting five-inch screen.',
    specs: ['6K up to 50 fps', '13 stops', 'EF mount']
  },

  {
    id: 'zeiss-cp3',
    name: 'ZEISS CP.3 XD 18mm',
    brand: 'Zeiss',
    category: 'lens',
    image: 'zeiss-cp3.webp',
    price: 650000,
    description: 'Manual-focus wide prime with lens data output.',
    specs: ['18mm · T2.9', 'Full-frame coverage', 'PL mount']
  },

  {
    id: 'canon-sumire',
    name: 'Canon Sumire 24mm',
    brand: 'Canon',
    category: 'lens',
    image: 'canon-sumire.webp',
    price: 700000,
    description: 'A warm, gentle rendering, especially wide open.',
    specs: ['24mm · T1.5', 'Full-frame coverage', 'PL mount']
  },

  {
    id: 'vespid',
    name: 'DZOFilm VESPID prime set',
    brand: 'DZOFilm',
    category: 'lens',
    image: 'vespid.webp',
    price: 1800000,
    description: 'Matched primes: 25, 35, 50, 75, 100, and 125mm.',
    specs: ['6 lenses · T2.1', 'Full-frame coverage', 'PL mount']
  },

  {
    id: 'cooke-sp3',
    name: 'Cooke SP3 prime set',
    brand: 'Cooke',
    category: 'lens',
    image: 'cooke-sp3.webp',
    price: 2500000,
    description: 'Matched primes: 25, 32, 50, 75, and 100mm.',
    specs: ['5 lenses · T2.4', 'Full-frame coverage', 'E mount']
  },

  {
    id: 'gopro-13',
    name: 'GoPro HERO13 Black',
    brand: 'GoPro',
    category: 'digital',
    image: 'gopro-13.webp',
    price: 350000,
    description: 'Stabilized point-of-view footage in a pocket-sized body.',
    specs: ['5.3K up to 60 fps', '4K up to 120 fps', 'HyperSmooth 6.0']
  },

  {
    id: 'insta-x5',
    name: 'Insta360 X5',
    brand: 'Insta360',
    category: 'digital',
    image: 'insta-x5.webp',
    price: 400000,
    description: 'Shoot in 360 degrees. Choose the frame later.',
    specs: ['8K 360° up to 30 fps', 'Dual 1/1.28-inch sensors', 'FlowState stabilization']
  }
];

// Price and date helpers

function rupiah(value) {
  return 'Rp ' + value.toLocaleString('id-ID');
}

function findProduct(id) {
  return products.find(function (product) {
    return product.id === id;
  });
}

function todayInJakarta() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  let year = '';
  let month = '';
  let day = '';
  parts.forEach(function (part) {
    if (part.type === 'year') {
      year = part.value;
    }

    if (part.type === 'month') {
      month = part.value;
    }

    if (part.type === 'day') {
      day = part.value;
    }
  });
  return year + '-' + month + '-' + day;
}

function digitsOnly(value) {
  if (value.length === 0) {
    return false;
  }

  for (let i = 0; i < value.length; i++) {
    if (value[i] < '0' || value[i] > '9') {
      return false;
    }
  }

  return true;
}

function validDate(value) {
  if (value.length !== 10 || value[4] !== '-' || value[7] !== '-') {
    return false;
  }

  const dateDigits = value.slice(0, 4) + value.slice(5, 7) + value.slice(8, 10);

  if (!digitsOnly(dateDigits)) {
    return false;
  }

  const date = new Date(value + 'T12:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function displayDate(value) {
  return new Date(value + 'T12:00:00Z').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function formatDuration(days) {
  if (days % 7 === 0) {
    return days / 7 + (days === 7 ? ' week' : ' weeks');
  }

  return days + (days === 1 ? ' day' : ' days');
}

// Header navigation and search

function setupNavigation(pageParameters) {
  const search = document.getElementById('search');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');
  const equipmentMenu = document.getElementById('equipment-menu');

  search.value = pageParameters.get('q') || '';

  menuButton.addEventListener('click', function () {
    const isOpen = navigation.classList.toggle('is-open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? 'Close −' : 'Menu +';
  });

  document.addEventListener('click', function (event) {
    if (!equipmentMenu.contains(event.target)) {
      equipmentMenu.open = false;
    }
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
}

// Featured equipment on the home page

function showFeaturedEquipment() {
  const featured = document.getElementById('featured-products');

  if (!featured) {
    return;
  }

  const featuredIds = ['fx6', 'zeiss-cp3', 'alexa-35', 'canon-c50'];

  featuredIds.forEach(function (id) {
    const product = findProduct(id);

    featured.innerHTML += `
      <a
        class="featured-product"
        href="booking.html?equipment=${product.id}"
        aria-label="Book ${product.name}"
      >
        <div class="featured-image">
          <img
            src="assets/${product.image}"
            alt="${product.name}"
            loading="lazy"
          >
        </div>

        <div class="featured-info">
          <h3>${product.name}</h3>
          <p class="rate">${rupiah(product.price)} <span>/ day</span></p>
        </div>
      </a>
    `;
  });
}

// Catalogue search and filters

function setupCatalogue(pageParameters) {
  const productList = document.getElementById('product-list');

  if (!productList) {
    return;
  }

  const search = document.getElementById('search');
  const categoryButtons = document.querySelectorAll('.filter-button');
  const brandFilter = document.getElementById('brand-filter');
  const resultCount = document.getElementById('result-count');
  const emptyState = document.getElementById('empty-state');

  const category = pageParameters.get('category');
  const validCategories = ['cinema', 'digital', 'lens'];
  let selectedCategory = validCategories.includes(category) ? category : 'all';

  // Build the brand list from the equipment data.
  const brands = [];

  products.forEach(function (product) {
    if (!brands.includes(product.brand)) {
      brands.push(product.brand);
    }
  });

  brands.sort().forEach(function (brand) {
    const option = document.createElement('option');

    option.value = brand;
    option.textContent = brand;
    brandFilter.appendChild(option);
  });

  const selectedBrand = pageParameters.get('brand');

  if (brands.includes(selectedBrand)) {
    brandFilter.value = selectedBrand;
  }

  function updateCategoryButtons() {
    categoryButtons.forEach(function (button) {
      const isSelected = button.dataset.category === selectedCategory;
      button.setAttribute('aria-pressed', String(isSelected));
    });
  }

  function renderCatalogue() {
    const query = search.value.trim().toLowerCase();
    let count = 0;

    productList.innerHTML = '';

    products.forEach(function (product) {
      const searchableText = (
        product.name +
        ' ' +
        product.brand +
        ' ' +
        product.specs.join(' ')
      ).toLowerCase();

      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchesBrand =
        brandFilter.value === 'all' || product.brand === brandFilter.value;
      const matchesSearch = searchableText.includes(query);

      if (matchesCategory && matchesBrand && matchesSearch) {
        count++;

        productList.innerHTML += `
          <article class="product-card">
            <div class="product-image">
              <img
                src="assets/${product.image}"
                alt="${product.name}"
                loading="lazy"
              >
            </div>

            <div class="product-info">
              <h2>${product.name}</h2>
              <p class="product-specs">${product.specs.join(' &bull; ')}</p>

              <details class="product-details">
                <summary>Details</summary>
                <p class="product-description">${product.description}</p>
              </details>

              <div class="product-bottom">
                <p class="rate">${rupiah(product.price)} <span>/ day</span></p>
                <a
                  class="button"
                  href="booking.html?equipment=${product.id}"
                  aria-label="Book ${product.name}"
                >
                  Book
                </a>
              </div>
            </div>
          </article>
        `;
      }
    });

    resultCount.textContent = count + (count === 1 ? ' item' : ' items');
    emptyState.hidden = count > 0;
  }

  categoryButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      selectedCategory = button.dataset.category;
      updateCategoryButtons();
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

    updateCategoryButtons();
    renderCatalogue();
    search.focus();
  });

  updateCategoryButtons();
  renderCatalogue();
}

// Booking form and rental estimate

function setupBooking(pageParameters) {
  const form = document.getElementById('booking-form');

  if (!form) {
    return;
  }

  const equipment = document.getElementById('equipment');
  const duration = document.getElementById('duration');
  const rentalDate = document.getElementById('rental-date');
  const fullName = document.getElementById('full-name');
  const requestSummary = document.getElementById('form-status');
  const confirmationText = document.getElementById('confirmation-text');

  const fieldIds = [
    'equipment',
    'rental-date',
    'duration',
    'full-name',
    'phone',
    'terms'
  ];
  let hasReviewed = false;

  products.forEach(function (product) {
    const option = document.createElement('option');

    option.value = product.id;
    option.textContent = product.name + ' — ' + rupiah(product.price) + ' / day';
    equipment.appendChild(option);
  });

  const selectedEquipment = pageParameters.get('equipment');

  if (findProduct(selectedEquipment)) {
    equipment.value = selectedEquipment;
  }

  rentalDate.min = todayInJakarta();

  function updateEstimate() {
    const product = findProduct(equipment.value);
    const days = Number(duration.value);
    const durationIsValid =
      digitsOnly(duration.value) && Number.isInteger(days) && days >= 1 && days <= 30;
    const dateIsValid =
      validDate(rentalDate.value) && rentalDate.value >= todayInJakarta();

    const image = document.getElementById('estimate-image');
    const estimateName = document.getElementById('estimate-name');

    document.getElementById('estimate-empty').hidden = Boolean(product);
    image.hidden = !product;
    estimateName.hidden = !product;
    estimateName.textContent = product ? product.name : '';

    if (product) {
      image.src = 'assets/' + product.image;
      image.alt = product.name;
    } else {
      image.removeAttribute('src');
      image.alt = '';
    }

    document.getElementById('booking-product').textContent = product
      ? product.name
      : 'Booking';
    document.getElementById('daily-rate').textContent = product
      ? rupiah(product.price)
      : '—';
    document.getElementById('summary-duration').textContent = durationIsValid
      ? formatDuration(days)
      : '-';
    document.getElementById('summary-date').textContent = dateIsValid
      ? displayDate(rentalDate.value)
      : 'Select a date';
    document.getElementById('estimated-total').textContent =
      product && durationIsValid ? rupiah(product.price * days) : '—';

    let returnDate = '—';

    if (durationIsValid && dateIsValid) {
      const returnDay = new Date(rentalDate.value + 'T12:00:00Z');

      returnDay.setUTCDate(returnDay.getUTCDate() + days);
      returnDate = displayDate(returnDay.toISOString().slice(0, 10));
    }

    document.getElementById('return-date').textContent = returnDate;
  }

  function validateField(id) {
    const field = document.getElementById(id);
    const value = field.value;
    let message = '';

    if (id === 'equipment') {
      if (!findProduct(value)) {
        message = 'Please select a piece of equipment.';
      }
    } else if (id === 'rental-date') {
      if (!validDate(value) || value < todayInJakarta()) {
        message = 'Choose today or a future date in Jakarta.';
      }
    } else if (id === 'duration') {
      const days = Number(value);

      if (!digitsOnly(value) || !Number.isInteger(days) || days < 1 || days > 30) {
        message = 'Enter a whole number from 1 to 30 days.';
      }
    } else if (id === 'full-name') {
      if (value.trim().length === 0) {
        message = 'Please enter your full name.';
      }
    } else if (id === 'phone') {
      if (!digitsOnly(value) || value.length < 10 || value.length > 15) {
        message = 'Enter 10–15 digits, without spaces, letters, or symbols.';
      }
    } else if (id === 'terms') {
      if (!field.checked) {
        message = 'Please accept the Terms & Conditions to continue.';
      }
    }

    document.getElementById(id + '-error').textContent = message;
    field.setAttribute('aria-invalid', String(message !== ''));

    return message === '';
  }

  // Update the estimate while the user edits the form.
  fieldIds.forEach(function (id) {
    const field = document.getElementById(id);

    function handleFieldChange() {
      requestSummary.hidden = true;

      if (hasReviewed) {
        validateField(id);
      }

      updateEstimate();
    }

    field.addEventListener('input', handleFieldChange);
    field.addEventListener('change', handleFieldChange);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    hasReviewed = true;
    requestSummary.hidden = true;
    rentalDate.min = todayInJakarta();

    let firstInvalidField = null;

    fieldIds.forEach(function (id) {
      const fieldIsValid = validateField(id);

      if (!fieldIsValid && firstInvalidField === null) {
        firstInvalidField = document.getElementById(id);
      }
    });

    if (firstInvalidField) {
      firstInvalidField.focus();
      return;
    }

    const product = findProduct(equipment.value);
    const days = Number(duration.value);
    const name = fullName.value.trim();
    const startDate = displayDate(rentalDate.value);
    const rentalLength = formatDuration(days);
    const total = rupiah(product.price * days);

    confirmationText.textContent =
      `${name}, your request is for ${product.name} from ${startDate} ` +
      `for ${rentalLength}. Estimated cost: ${total}.`;

    updateEstimate();
    requestSummary.hidden = false;
    requestSummary.focus();
  });

  document.getElementById('new-booking').addEventListener('click', function () {
    form.reset();
    hasReviewed = false;
    requestSummary.hidden = true;

    fieldIds.forEach(function (id) {
      document.getElementById(id + '-error').textContent = '';
      document.getElementById(id).removeAttribute('aria-invalid');
    });

    rentalDate.min = todayInJakarta();
    updateEstimate();
    fullName.focus();
  });

  updateEstimate();
}

// Set up each part after the page has loaded.

document.addEventListener('DOMContentLoaded', function () {
  const pageParameters = new URLSearchParams(window.location.search);

  setupNavigation(pageParameters);
  showFeaturedEquipment();
  setupCatalogue(pageParameters);
  setupBooking(pageParameters);
});
