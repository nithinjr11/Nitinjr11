// ==========================================
// NITHIN RAO — FILMMAKER PORTFOLIO
// Main website interactions and film content
// ==========================================


// MOBILE NAVIGATION
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');

    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach(link => {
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


// ==========================================
// FILM INFORMATION AND MEDIA LIBRARY
// ==========================================

const films = {
  '16d': {
    number: '01 / 04',
    category: 'SHORT FILM · 2024',
    title: '16D',
    poster: 'posters/16D.jpeg',
    description:
      'A psychological thriller exploring women’s safety in India. A young woman’s heightened awareness blurs the line between what is real and imagined.',
    meta: '17 MIN · PSYCHOLOGICAL THRILLER',

    videos: [
      {
        title: 'THE FILM · FULL VERSION',
        type: 'youtube',
        src: 'https://www.youtube.com/embed/8EHMwYhbXgs'
      },
      {
        title: 'OFFICIAL TEASER',
        type: 'youtube',
        src: 'https://www.youtube.com/embed/jE5aTbyn1p0'
      },
      {
        title: 'STORYBOARD · VIDEO',
        type: 'mp4',
        src: 'storyboards/16d-storyboard-video.MP4'
      }
    ],

    extraPosters: [
      'posters/16D%20-2.jpeg.PNG',
      'posters/16D%20-3.jpeg.PNG'
    ],

    storyboards: [
      'storyboards/16d-storyboard-page.PNG'
    ],

    bts: [
      'bts/16d-bts-collage.jpg.jpg',
      'bts/16d-bts-02.jpg.jpg'
    ],

    screenplay: 'screenplays/16D%20-%20SCRIPT.pdf',
    screenplayLabel: 'READ THE SCREENPLAY'
  },


  'amara': {
    number: '02 / 04',
    category: 'ONE MINUTE FILM · 2025',
    title: 'AMARA',
    poster: 'posters/AMARA.jpeg',
    description:
      'A poetic reflection on mortality, legacy and the impermanence of life. Rooted in Telangana’s traditional and folk culture, AMARA explores how ideas and creations can outlive the human body.',
    meta: '1 MIN · POETIC / PHILOSOPHICAL',

    videos: [
      {
        title: 'THE FILM · FULL VERSION',
        type: 'youtube',
        src: 'https://www.youtube.com/embed/SX3QXQLb3rk'
      }
    ],

    extraPosters: [],
    storyboards: [
      'storyboards/amara-storyboard-01.PNG',
      'storyboards/amara-storyboard-02.PNG'
    ],

    bts: [],

    screenplay: 'screenplays/AMARA%20.pdf',
    screenplayLabel: 'READ THE SCREENPLAY'
  },


  'goti': {
    number: '03 / 04',
    category: 'SHORT FILM · 2025',
    title: 'GOTI',
    poster: 'posters/GOTI.webp',
    description:
      'An ancient house with 108 sacred pillars holds fragments of a cosmic darkness. Centuries later, its seal begins to weaken.',
    meta: '14 MIN · PHILOSOPHICAL THRILLER',

    videos: [
      {
        title: 'THE FILM · FULL VERSION',
        type: 'youtube',
        src: 'https://www.youtube.com/embed/02mrS2ZOCfk'
      }
    ],

    extraPosters: [
      'posters/goti-2.jpeg.PNG'
    ],

    storyboards: [
      'storyboards/goti-storyboard-01.PNG',
      'storyboards/goti-storyboard-02.PNG'
    ],

    bts: [
      'bts/goti-bts-collage.jpg%20.jpg',
      'bts/goti-bts-02.jpg.jpg',
      'bts/goti-bts-03.jpg.jpg'
    ],

    screenplay: 'screenplays/GOTI%20.pdf',
    screenplayLabel: 'READ THE SCREENPLAY'
  },


  'animals': {
    number: '04 / 04',
    category: 'UPCOMING PROJECT',
    title: 'ANIMALS',
    poster: 'posters/ANIMALS.jpeg',
    description:
      'On a blizzardy night, Christy, a traveling salesman, picks up Lancy, a stranded hitchhiker. Their journey unfolds into a disturbing revelation: they are a married couple bound by violence, obsession and a shared darkness.',
    meta: 'SCRIPT & STORYBOARD COMPLETED · SEEKING PRODUCTION SUPPORT',

    videos: [],
    extraPosters: [],

    storyboards: [
      'storyboards/animals-storyboard-01.jpg',
      'storyboards/animals-storyboard-02.jpg'
    ],

    bts: [],

    screenplay: 'screenplays/ANIMALS%20TITLE%20PAGE.pdf',
    screenplayLabel: 'OPEN PROJECT TITLE PAGE'
  }
};


// ==========================================
// FILM DETAIL ELEMENTS
// ==========================================

const posters = document.querySelectorAll('.poster');
const detail = document.getElementById('film-detail');

const detailBack = document.querySelector('.detail-back');
const detailClose = document.querySelector('.detail-close');

const videoSection = document.getElementById('detail-video-section');
const videoList = document.getElementById('detail-video-list');

const extraPosterSection = document.getElementById('detail-extra-posters');
const extraPosterGallery = document.getElementById('extra-poster-gallery');

const storyboardSection = document.getElementById('detail-storyboard');
const storyboardGallery = document.getElementById('storyboard-gallery');

const btsSection = document.getElementById('detail-bts');
const btsGallery = document.getElementById('bts-gallery');

const screenplaySection = document.getElementById('detail-screenplay');
const screenplayLink = document.getElementById('screenplay-link');


// ==========================================
// RESET POSTER WALL
// ==========================================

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


// ==========================================
// CLEAR MEDIA
// ==========================================

function clearMedia() {
  if (videoList) videoList.innerHTML = '';
  if (extraPosterGallery) extraPosterGallery.innerHTML = '';
  if (storyboardGallery) storyboardGallery.innerHTML = '';
  if (btsGallery) btsGallery.innerHTML = '';
}


// ==========================================
// VIDEO PLAYER CREATION
// ==========================================

function createVideoItem(video, filmTitle) {
  const item = document.createElement('div');
  item.className = 'video-item';

  const heading = document.createElement('p');
  heading.className = 'video-item-title';
  heading.textContent = video.title;

  const wrap = document.createElement('div');
  wrap.className = 'detail-video-wrap';

  if (video.type === 'youtube') {
    const iframe = document.createElement('iframe');

    iframe.src = video.src;
    iframe.title = filmTitle + ' — ' + video.title;
    iframe.loading = 'lazy';

    iframe.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';

    iframe.allowFullscreen = true;

    wrap.appendChild(iframe);
  }

  if (video.type === 'mp4') {
    const player = document.createElement('video');

    player.className = 'detail-video';
    player.src = video.src;
    player.controls = true;
    player.playsInline = true;
    player.preload = 'metadata';

    player.setAttribute('aria-label', filmTitle + ' storyboard video');

    wrap.appendChild(player);
  }

  item.appendChild(heading);
  item.appendChild(wrap);

  return item;
}


// ==========================================
// IMAGE GALLERY CREATION
// ==========================================

function createImageGallery(container, images, title, className) {
  if (!container || !images || images.length === 0) {
    return false;
  }

  images.forEach((src, index) => {
    const image = document.createElement('img');

    image.src = src;
    image.alt = title + ' — ' + className + ' ' + (index + 1);
    image.loading = 'lazy';

    container.appendChild(image);
  });

  return true;
}


// ==========================================
// OPEN FILM DETAIL
// ==========================================

function openFilm(film, sourcePoster = null) {
  if (!detail || !film) return;

  clearMedia();

  const image = detail.querySelector('.detail-poster');
  const number = detail.querySelector('.detail-number');
  const category = detail.querySelector('.detail-category');
  const title = detail.querySelector('.detail-title');
  const description = detail.querySelector('.detail-description');
  const meta = detail.querySelector('.detail-meta');

  // FILM INFORMATION
  if (image) {
    image.src = film.poster;
    image.alt = film.title + ' original film poster';
  }

  if (number) number.textContent = film.number;
  if (category) category.textContent = film.category;
  if (title) title.textContent = film.title;
  if (description) description.textContent = film.description;
  if (meta) meta.textContent = film.meta;


  // VIDEOS
  if (videoList && videoSection && film.videos.length > 0) {
    film.videos.forEach(video => {
      videoList.appendChild(createVideoItem(video, film.title));
    });

    videoSection.style.display = '';
  } else if (videoSection) {
    videoSection.style.display = 'none';
  }


  // ADDITIONAL POSTERS
  const hasExtraPosters = createImageGallery(
    extraPosterGallery,
    film.extraPosters,
    film.title,
    'alternate poster'
  );

  if (extraPosterSection) {
    extraPosterSection.style.display = hasExtraPosters ? '' : 'none';
  }


  // STORYBOARD
  const hasStoryboards = createImageGallery(
    storyboardGallery,
    film.storyboards,
    film.title,
    'storyboard'
  );

  if (storyboardSection) {
    storyboardSection.style.display = hasStoryboards ? '' : 'none';
  }


  // BEHIND THE SCENES
  const hasBTS = createImageGallery(
    btsGallery,
    film.bts,
    film.title,
    'behind the scenes'
  );

  if (btsSection) {
    btsSection.style.display = hasBTS ? '' : 'none';
  }


  // SCREENPLAY / PROJECT TITLE PAGE
  if (screenplaySection && screenplayLink && film.screenplay) {
    screenplayLink.href = film.screenplay;

    const label = screenplayLink.querySelector('span:first-child');

    if (label) {
      label.textContent = film.screenplayLabel;
    }

    screenplaySection.style.display = '';
  } else if (screenplaySection) {
    screenplaySection.style.display = 'none';
  }

  // CINEMATIC POSTER TRANSITION
  const revealDetail = () => {
    detail.classList.add('is-open');
    detail.setAttribute('aria-hidden', 'false');
    document.body.classList.add('detail-open');
    detail.scrollTop = 0;

    const detailInner = detail.querySelector('.detail-inner');
    if (detailInner) detailInner.scrollTop = 0;
  };

  if (sourcePoster) {
    animatePosterToScreen(sourcePoster, revealDetail);
  } else {
    revealDetail();
  }
}
// ==========================================
// CLOSE FILM DETAIL
// ==========================================

function closeFilm() {
  if (!detail) return;

  detail.classList.remove('is-open');
  detail.setAttribute('aria-hidden', 'true');

  document.body.classList.remove('detail-open');

  clearMedia();
  resetPosters();
}


// ==========================================
// POSTER WALL — TWO TAP EXPERIENCE
// ==========================================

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

    // SECOND TAP: ENTER FILM
    openFilm(film, poster);
  });
});


// BACK AND CLOSE BUTTONS
if (detailBack) {
  detailBack.addEventListener('click', closeFilm);
}

if (detailClose) {
  detailClose.addEventListener('click', closeFilm);
}


// ESCAPE KEY
document.addEventListener('keydown', event => {
  if (
    event.key === 'Escape' &&
    detail &&
    detail.classList.contains('is-open')
  ) {
    closeFilm();
  }
});


// ==========================================
// CONTACT FORM — FORMSPREE
// ==========================================

const inquiryForm = document.getElementById('inquiry-form');
const formStatus = document.getElementById('form-status');

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener('submit', async event => {
    event.preventDefault();

    const submitButton = inquiryForm.querySelector('.submit-inquiry');
    const submitText = submitButton?.querySelector('span:first-child');

    // PREVENT EMPTY OR DUPLICATE SUBMISSIONS
    if (!inquiryForm.reportValidity()) return;

    if (submitButton) {
      submitButton.disabled = true;
    }

    if (submitText) {
      submitText.textContent = 'SENDING...';
    }

    formStatus.textContent = '';
    formStatus.classList.remove('error');

    try {
      const response = await fetch(inquiryForm.action, {
        method: 'POST',
        body: new FormData(inquiryForm),
        headers: {
          Accept: 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      inquiryForm.reset();

      formStatus.textContent =
        'Inquiry received. Thank you for reaching out.';

    } catch (error) {
      formStatus.textContent =
        'Something went wrong. Please try again or email me directly.';

      formStatus.classList.add('error');

    } finally {
      if (submitButton) {
        submitButton.disabled = false;
      }

      if (submitText) {
        submitText.textContent = 'SEND YOUR INQUIRY';
      }
    }
  });
}

/* =========================================
   HALL OF FRAMES — 3D POINTER MOVEMENT
========================================= */

(() => {
  const posters = document.querySelectorAll(".poster");

  if (!posters.length) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (reducedMotion || !finePointer) return;

  posters.forEach((poster) => {
    poster.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      if (poster.classList.contains("is-expanded")) return;

      const rect = poster.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const rotateY = (x - 0.5) * 9;
      const rotateX = (0.5 - y) * 9;

      poster.style.setProperty("--tilt-x", `${rotateX}deg`);
      poster.style.setProperty("--tilt-y", `${rotateY}deg`);
    });

    poster.addEventListener("pointerleave", () => {
      poster.style.setProperty("--tilt-x", "0deg");
      poster.style.setProperty("--tilt-y", "0deg");
    });
  });
})();

/* ==========================================
   STAGE 5 — INTERACTIVE 3D EXHIBITION WALL
========================================== */

(() => {
  const wall = document.querySelector(".poster-wall");

  if (!wall) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const desktopPointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (reducedMotion || !desktopPointer) return;

  wall.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;

    const rect = wall.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 2.5;
    const rotateX = (0.5 - y) * 1.8;

    wall.style.setProperty(
      "--room-tilt-x",
      `${rotateX}deg`
    );

    wall.style.setProperty(
      "--room-tilt-y",
      `${rotateY}deg`
    );
  });

  wall.addEventListener("pointerleave", () => {
    wall.style.setProperty("--room-tilt-x", "0deg");
    wall.style.setProperty("--room-tilt-y", "0deg");
  });
})();
  /* ==========================================
   CINEMATIC POSTER-TO-SCREEN TRANSITION
========================================== */


function animatePosterToScreen(poster, onComplete) {
  const originalImage = poster.querySelector('img');

  if (!originalImage) {
    onComplete();
    return;
  }

  const start = originalImage.getBoundingClientRect();

  const naturalWidth = originalImage.naturalWidth || start.width;
  const naturalHeight = originalImage.naturalHeight || start.height;
  const aspectRatio = naturalWidth / naturalHeight;

  const maxWidth = window.innerWidth - 32;
  const maxHeight = window.innerHeight - 48;

  let targetWidth = Math.min(maxWidth, maxHeight * aspectRatio);
  let targetHeight = targetWidth / aspectRatio;

  const targetLeft = (window.innerWidth - targetWidth) / 2;
  const targetTop = (window.innerHeight - targetHeight) / 2;

  const layer = document.createElement('div');
  layer.className = 'poster-transition-layer';

  const image = document.createElement('img');
  image.src = originalImage.src;
  image.alt = originalImage.alt;

  layer.appendChild(image);
  document.body.appendChild(layer);

  layer.style.opacity = '0';
  layer.style.transition = 'opacity 0.25s ease';

  image.style.position = 'absolute';
  image.style.left = start.left + 'px';
  image.style.top = start.top + 'px';
  image.style.width = start.width + 'px';
  image.style.height = start.height + 'px';
  image.style.maxWidth = 'none';
  image.style.objectFit = 'contain';
  image.style.transition =
    'left 0.95s cubic-bezier(.16,1,.3,1), ' +
    'top 0.95s cubic-bezier(.16,1,.3,1), ' +
    'width 0.95s cubic-bezier(.16,1,.3,1), ' +
    'height 0.95s cubic-bezier(.16,1,.3,1)';

  image.getBoundingClientRect();

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      layer.style.opacity = '1';

      image.style.left = targetLeft + 'px';
      image.style.top = targetTop + 'px';
      image.style.width = targetWidth + 'px';
      image.style.height = targetHeight + 'px';
    });
  });

  let finished = false;

  function finishTransition() {
    if (finished) return;
    finished = true;

    onComplete();

    layer.style.opacity = '0';

    setTimeout(() => {
      layer.remove();
    }, 600);
  }

  image.addEventListener('transitionend', (event) => {
    if (event.propertyName === 'height') {
      finishTransition();
    }
  });

  setTimeout(finishTransition, 1300);
}


  const start = originalImage.getBoundingClientRect();

  const width = originalImage.naturalWidth || start.width;
  const height = originalImage.naturalHeight || start.height;

  const scale = Math.min(
    (window.innerWidth - 32) / width,
    (window.innerHeight - 48) / height
  );

  const targetWidth = width * scale;
  const targetHeight = height * scale;

  const targetLeft = (window.innerWidth - targetWidth) / 2;
  const targetTop = (window.innerHeight - targetHeight) / 2;

  const layer = document.createElement('div');
  layer.className = 'poster-transition-layer';

  const image = document.createElement('img');
  image.src = originalImage.src;
  image.alt = originalImage.alt;

  layer.appendChild(image);
  document.body.appendChild(layer);

  image.style.left = start.left + 'px';
  image.style.top = start.top + 'px';
  image.style.width = start.width + 'px';
  image.style.height = start.height + 'px';

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (reducedMotion || !image.animate) {
    onComplete();
    layer.remove();
    return;
  }

  const zoom = image.animate([
    {
      left: start.left + 'px',
      top: start.top + 'px',
      width: start.width + 'px',
      height: start.height + 'px'
    },
    {
      left: targetLeft + 'px',
      top: targetTop + 'px',
      width: targetWidth + 'px',
      height: targetHeight + 'px'
    }
  ], {
    duration: 950,
    easing: 'cubic-bezier(.16,1,.3,1)',
    fill: 'forwards'
  });

  layer.animate([
    { opacity: 0 },
    { opacity: 1 }
  ], {
    duration: 650,
    easing: 'ease-out',
    fill: 'forwards'
  });

  zoom.onfinish = () => {
    onComplete();

    layer.animate([
      { opacity: 1 },
      { opacity: 0 }
    ], {
      duration: 550,
      easing: 'ease-in-out',
      fill: 'forwards'
    }).onfinish = () => layer.remove();
  };
}

function animatePosterToScreen(poster, onComplete) {
  const originalImage = poster.querySelector('img');

  if (!originalImage) {
    onComplete();
    return;
  }

  const start = originalImage.getBoundingClientRect();
  const ratio =
    (originalImage.naturalWidth || start.width) /
    (originalImage.naturalHeight || start.height);

  const maxWidth = window.innerWidth - 24;
  const maxHeight = window.innerHeight - 32;

  let finalWidth = maxWidth;
  let finalHeight = finalWidth / ratio;

  if (finalHeight > maxHeight) {
    finalHeight = maxHeight;
    finalWidth = finalHeight * ratio;
  }

  const finalLeft = (window.innerWidth - finalWidth) / 2;
  const finalTop = (window.innerHeight - finalHeight) / 2;

  const layer = document.createElement('div');
  layer.className = 'poster-transition-layer';

  const image = document.createElement('img');
  image.src = originalImage.currentSrc || originalImage.src;
  image.alt = originalImage.alt;

  layer.appendChild(image);
  document.body.appendChild(layer);

  Object.assign(image.style, {
    position: 'fixed',
    left: start.left + 'px',
    top: start.top + 'px',
    width: start.width + 'px',
    height: start.height + 'px',
    maxWidth: 'none',
    objectFit: 'contain',
    transition: 'none'
  });

  image.getBoundingClientRect();

  requestAnimationFrame(() => {
    image.style.transition =
      'left 1.15s cubic-bezier(.16,1,.3,1), ' +
      'top 1.15s cubic-bezier(.16,1,.3,1), ' +
      'width 1.15s cubic-bezier(.16,1,.3,1), ' +
      'height 1.15s cubic-bezier(.16,1,.3,1)';

    requestAnimationFrame(() => {
      layer.classList.add('is-visible');
      image.style.left = finalLeft + 'px';
      image.style.top = finalTop + 'px';
      image.style.width = finalWidth + 'px';
      image.style.height = finalHeight + 'px';
    });
  });

  let completed = false;

  function finish() {
    if (completed) return;
    completed = true;

    onComplete();
    layer.classList.remove('is-visible');

    setTimeout(() => layer.remove(), 450);
  }

  image.addEventListener('transitionend', event => {
    if (event.propertyName === 'height') finish();
  });

  setTimeout(finish, 1500);
}


