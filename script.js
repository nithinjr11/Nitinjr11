// MOBILE NAVIGATION
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// CURRENT YEAR
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

// FILM INFORMATION
const films = {
  '16d': {
    number: '01 / 04',
    category: 'SHORT FILM · 2024',
    title: '16D',
    poster: 'posters/16D.jpeg',
    description: 'A psychological thriller on women’s safety in India. A young woman’s heightened awareness blurs the line between what is real and imagined.',
    meta: '17 MIN · PSYCHOLOGICAL THRILLER',
    video: 'https://www.youtube.com/embed/8EHMwYhbXgs',
    videoType: 'youtube',
    aspectRatio: '16 / 9'
  },

  'amara': {
    number: '02 / 04',
    category: 'ONE MINUTE FILM · 2025',
    title: 'AMARA',
    poster: 'posters/AMARA.jpeg',
    description: 'A visually poetic reflection on mortality and legacy — the impermanence of life and the immortality of ideas.',
    meta: '1 MIN · DRAMA / PHILOSOPHICAL',
    video: 'https://www.youtube.com/embed/SX3QXQLb3rk',
    videoType: 'youtube',
    aspectRatio: '16 / 9'
  },

  'goti': {
    number: '03 / 04',
    category: 'SHORT FILM · 2025',
    title: 'GOTI',
    poster: 'posters/GOTI.webp',
    description: 'An ancient house with 108 sacred pillars holds fragments of a cosmic darkness. Centuries later, its seal begins to weaken.',
    meta: '14 MIN · PHILOSOPHICAL THRILLER',
    video: 'https://www.youtube.com/embed/02mrS2ZOCfk',
    videoType: 'youtube',
    aspectRatio: '4 / 3'
  },

  'animals': {
    number: '04 / 04',
    category: 'UPCOMING PROJECT',
    title: 'ANIMALS',
    poster: 'posters/ANIMALS.jpeg',
    description: 'On a blizzardy night, Christy, a traveling salesman, picks up Lancy, a stranded hitchhiker. Their journey unfolds into a disturbing revelation: they are a married couple bound by violence, obsession and a shared darkness.',
    meta: 'SCRIPT & STORYBOARD COMPLETED · SEEKING PRODUCTION SUPPORT',
    video: null,
    videoType: null,
    aspectRatio: null
  }
};

// HALL OF FRAMES
const posters = document.querySelectorAll('.poster');
const detail = document.querySelector('.film-detail');

const detailBack = document.querySelector('.detail-back');
const detailClose = document.querySelector('.detail-close');

const videoSection = document.getElementById('detail-video-section');
const videoContainer = document.getElementById('detail-video');

// RESET POSTERS
function resetPosters() {
  posters.forEach(poster => {
    poster.classList.remove('is-expanded');
    poster.setAttribute('aria-pressed', 'false');

    const action = poster.querySelector('.poster-action');

    if (action) {
      action.textContent = 'ENTER THE FRAME ↗';
    }
  });
}

// CLEAR VIDEO
function clearVideo() {
  if (videoContainer) {
    videoContainer.innerHTML = '';
    videoContainer.style.aspectRatio = '16 / 9';
    videoContainer.style.minHeight = '0';
  }
}

// OPEN FILM
function openFilm(film) {
  if (!detail || !film) return;

  const image = detail.querySelector('.detail-poster');
  const number = detail.querySelector('.detail-number');
  const category = detail.querySelector('.detail-category');
  const title = detail.querySelector('.detail-title');
  const description = detail.querySelector('.detail-description');
  const meta = detail.querySelector('.detail-meta');

  if (image) {
    image.src = film.poster;
    image.alt = film.title + ' original film poster';
  }

  if (number) number.textContent = film.number;
  if (category) category.textContent = film.category;
  if (title) title.textContent = film.title;
  if (description) description.textContent = film.description;
  if (meta) meta.textContent = film.meta;

  // VIDEO PLAYER
  clearVideo();

  if (film.video && videoContainer && videoSection) {
    videoContainer.style.aspectRatio = film.aspectRatio || '16 / 9';
    videoContainer.style.minHeight = '0';

    const iframe = document.createElement('iframe');

    iframe.src = film.video;
    iframe.title = film.title + ' film player';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';

    videoContainer.appendChild(iframe);
    videoSection.style.display = 'block';
  } else if (videoSection) {
    videoSection.style.display = 'none';
  }

  // OPEN DETAIL SCREEN
  detail.classList.add('is-open');
  detail.setAttribute('aria-hidden', 'false');
  document.body.classList.add('detail-open');
}

// CLOSE FILM
function closeFilm() {
  if (!detail) return;

  detail.classList.remove('is-open');
  detail.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('detail-open');

  clearVideo();
  resetPosters();
}

// POSTER INTERACTION
posters.forEach(poster => {
  poster.setAttribute('aria-pressed', 'false');

  poster.addEventListener('click', () => {
    const filmId = poster.dataset.film;
    const film = films[filmId];

    if (!film) return;

    // FIRST TAP: EXPAND POSTER
    if (!poster.classList.contains('is-expanded')) {
      resetPosters();

      poster.classList.add('is-expanded');
      poster.setAttribute('aria-pressed', 'true');

      const action = poster.querySelector('.poster-action');

      if (action) {
        action.textContent = 'TAP AGAIN TO ENTER ↗';
      }

      return;
    }

    // SECOND TAP: OPEN FILM
    openFilm(film);
  });
});

// BACK BUTTON
if (detailBack) {
  detailBack.addEventListener('click', closeFilm);
}

if (detailClose) {
  detailClose.addEventListener('click', closeFilm);
}

// ESCAPE KEY
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && detail?.classList.contains('is-open')) {
    closeFilm();
  }
});
// CONTACT FORM — FORMSPREE
const inquiryForm = document.getElementById('inquiry-form');
const formStatus = document.getElementById('form-status');

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = inquiryForm.querySelector('.submit-inquiry');
    const submitText = submitButton.querySelector('span');

    submitButton.disabled = true;
    submitText.textContent = 'SENDING...';

    formStatus.textContent = '';
    formStatus.classList.remove('error');

    try {
      const response = await fetch(inquiryForm.action, {
        method: 'POST',
        body: new FormData(inquiryForm),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        inquiryForm.reset();
        formStatus.textContent =
          'Inquiry received. Thank you for reaching out.';

      } else {
        throw new Error('Submission failed');
      }

    } catch (error) {
      formStatus.textContent =
        'Something went wrong. Please try again or email me directly.';
      formStatus.classList.add('error');

    } finally {
      submitButton.disabled = false;
      submitText.textContent = 'SEND YOUR INQUIRY';
    }
  });
}
