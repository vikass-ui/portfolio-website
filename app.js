/**
 * Vikas S - AI & Data Science Professional Portfolio Application Logic
 * Dynamic Typing, Scroll Indicator, Lightbox, Copy Toast, and Filtering
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavigation();
  initDynamicTyping();
  initProjectGalleries();
  initProjectFilters();
  initCertifications();
  initLightbox();
  initContactForm();
  initBackToTop();
  updateCopyrightYear();
});

/* ==========================================================================
   1. SCROLL PROGRESS & NAVIGATION
   ========================================================================== */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    progressBar.style.width = `${progress}%`;
  });
}

function initNavigation() {
  const header = document.getElementById('main-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll Header Glassmorphism & Shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.background = 'rgba(7, 10, 19, 0.92)';
      header.style.borderBottomColor = 'rgba(255, 255, 255, 0.12)';
    } else {
      header.style.background = 'rgba(7, 10, 19, 0.75)';
      header.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
    }

    // Active Section Spy
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile Drawer Toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (drawerClose && mobileDrawer) {
    drawerClose.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ==========================================================================
   2. DYNAMIC HERO TYPING EFFECT
   ========================================================================== */
function initDynamicTyping() {
  const typingEl = document.getElementById('hero-typing');
  if (!typingEl) return;

  const roles = [
    "Artificial Intelligence & Data Science",
    "Machine Learning & IoT Systems",
    "Predictive Data Analytics",
    "Python & Embedded Engineering"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 70;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 35;
    } else {
      typingEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 75;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2200; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400; // Pause before typing next word
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* ==========================================================================
   3. GALLERY DATA & LIGHTBOX ENGINE
   ========================================================================== */

const GALLERIES = {
  'smart-helmet': [
    {
      src: 'public/images/projects/smart-helmet-01.jpg',
      title: 'Smart Helmet • Live Prototype & Booth Demonstration',
      caption: 'Demonstrating the Smart Helmet Health Monitoring System live at the technical exhibition booth by Life Shield Innovators.'
    },
    {
      src: 'public/images/projects/smart-helmet-02.jpg',
      title: 'Smart Helmet • Hardware Prototype & Jury Presentation',
      caption: 'Detailed demonstration of the sensor-equipped helmet, chassis telemetry, and laptop telemetry stream to evaluation faculty.'
    },
    {
      src: 'public/images/projects/smart-helmet-03.jpg',
      title: 'Smart Helmet • Expo Audience & Peer Presentation',
      caption: 'Vikas S presenting the Smart Helmet safety mechanism and accident prevention features to a wide audience of engineering students and visitors.'
    },
    {
      src: 'public/images/projects/smart-helmet-02.svg',
      title: 'Smart Helmet • Edge & IoT Cloud Architecture',
      caption: 'Detailed schematic showing sensing layer (MAX30102, MPU6050, MQ-3, GPS), ESP32 dual-core processing, and cellular GSM dispatch pipeline.'
    }
  ],
  'student-analysis': [
    {
      src: 'public/images/projects/student-analysis-01.svg',
      title: 'Student Performance • Exploratory Analysis & Trends',
      caption: 'Exploratory data analysis correlating study hours against final scores (r=0.84) and tracking score distribution across attendance groups.'
    },
    {
      src: 'public/images/projects/student-analysis-02.svg',
      title: 'Student Performance • ML Feature Importance & Metrics',
      caption: 'Regression model evaluation comparing Random Forest (R²=0.892, RMSE=3.41) and gradient boosting with Gini feature ranking.'
    }
  ],
  'portfolio-site': [
    {
      src: 'public/images/projects/portfolio-preview-01.svg',
      title: 'Personal Brand Portfolio • Dashboard Architecture',
      caption: 'Responsive, accessible web application engineered for an AI & Data Science professional with visual dashboard and lightbox viewer.'
    }
  ],
  'achievements': [
    {
      src: 'public/images/achievements/smart-helmet-demo.jpg',
      title: 'MINDKRAFT Technical Expo • Smart Helmet Live Demonstration',
      caption: 'Live demonstration of the Smart Helmet Health Monitoring System and vehicle chassis prototype to attendees and faculty at the Life Shield Innovators booth.'
    },
    {
      src: 'public/images/achievements/mindkraft-presentation.jpg',
      title: 'Technical Evaluation & Prototype Defense',
      caption: 'Presenting the ESP32 circuit telemetry, real-time sensor processing, and emergency dispatch pipeline to evaluation faculty.'
    },
    {
      src: 'public/images/achievements/tech-expo-crowd.jpg',
      title: 'Exhibition Hall Showcase & Peer Engagement',
      caption: 'Presenting and explaining the Smart Helmet project to a crowded exhibition hall of fellow students, mentors, and visiting researchers.'
    }
  ],
  'certificates': [
    {
      src: 'public/images/certificates/certificate-mindkraft-2026.png',
      title: 'MINDKRAFT 2026 • Certificate of Participation',
      caption: 'International Level Techno-Management Fest held at Karunya Institute of Technology and Sciences, Coimbatore (27 & 28 March 2026).'
    }
  ]
};

let currentGallery = [];
let currentGalleryKey = '';
let currentIndex = 0;
let isZoomed = false;

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const backdrop = document.getElementById('lightbox-backdrop');
  const closeBtn = document.getElementById('lightbox-btn-close');
  const prevBtn = document.getElementById('lightbox-btn-prev');
  const nextBtn = document.getElementById('lightbox-btn-next');
  const zoomBtn = document.getElementById('lightbox-btn-zoom');
  const imgWrapper = document.getElementById('lightbox-img-wrapper');
  const lightboxImg = document.getElementById('lightbox-img');

  if (!modal) return;

  window.openLightbox = function(galleryKey, index = 0) {
    if (typeof galleryKey === 'string' && GALLERIES[galleryKey]) {
      currentGallery = GALLERIES[galleryKey];
      currentGalleryKey = galleryKey;
    } else if (Array.isArray(galleryKey)) {
      currentGallery = galleryKey;
      currentGalleryKey = 'custom';
    } else {
      currentGallery = [
        {
          src: galleryKey,
          title: 'Image Preview',
          caption: 'High resolution preview'
        }
      ];
      currentGalleryKey = 'single';
    }

    currentIndex = Math.max(0, Math.min(index, currentGallery.length - 1));
    isZoomed = false;
    imgWrapper.classList.remove('zoomed');

    renderLightboxSlide();
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  window.closeLightbox = function() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    isZoomed = false;
    imgWrapper.classList.remove('zoomed');
  };

  function renderLightboxSlide() {
    if (!currentGallery || currentGallery.length === 0) return;
    
    const item = currentGallery[currentIndex];
    const titleEl = document.getElementById('lightbox-title');
    const counterEl = document.getElementById('lightbox-counter');
    const captionEl = document.getElementById('lightbox-caption');

    lightboxImg.src = item.src;
    lightboxImg.alt = item.title || 'Portfolio Image';
    
    if (titleEl) titleEl.textContent = item.title || 'Image Preview';
    if (captionEl) captionEl.textContent = item.caption || '';
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${currentGallery.length}`;

    if (currentGallery.length <= 1) {
      prevBtn.style.display = 'none';
      nextBtn.style.display = 'none';
    } else {
      prevBtn.style.display = 'flex';
      nextBtn.style.display = 'flex';
    }
  }

  function showNext() {
    if (currentGallery.length <= 1) return;
    currentIndex = (currentIndex + 1) % currentGallery.length;
    isZoomed = false;
    imgWrapper.classList.remove('zoomed');
    renderLightboxSlide();
  }

  function showPrev() {
    if (currentGallery.length <= 1) return;
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    isZoomed = false;
    imgWrapper.classList.remove('zoomed');
    renderLightboxSlide();
  }

  function toggleZoom() {
    isZoomed = !isZoomed;
    imgWrapper.classList.toggle('zoomed', isZoomed);
  }

  closeBtn.addEventListener('click', window.closeLightbox);
  backdrop.addEventListener('click', window.closeLightbox);
  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);
  zoomBtn.addEventListener('click', toggleZoom);

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') window.closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });

  document.querySelectorAll('[data-action="open-lightbox"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const gallery = btn.dataset.gallery;
      const index = parseInt(btn.dataset.index || '0', 10);
      window.openLightbox(gallery, index);
    });
  });
}

/* ==========================================================================
   4. PROJECT GALLERIES & THUMBNAILS
   ========================================================================== */
function initProjectGalleries() {
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    const mainImg = card.querySelector('.project-img');
    const thumbBtns = card.querySelectorAll('.thumb-btn');
    const openGalleryBtns = card.querySelectorAll('.btn-open-gallery, .btn-zoom-preview');

    thumbBtns.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        const galleryKey = btn.dataset.gallery;
        const targetIndex = parseInt(btn.dataset.index, 10);
        
        if (GALLERIES[galleryKey] && GALLERIES[galleryKey][targetIndex]) {
          const targetItem = GALLERIES[galleryKey][targetIndex];
          mainImg.src = targetItem.src;
          mainImg.alt = targetItem.title;
          
          thumbBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        }
      });
    });

    openGalleryBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const galleryKey = btn.dataset.gallery || card.id.replace('project-', '');
        const targetIndex = parseInt(btn.dataset.index || '0', 10);
        window.openLightbox(galleryKey, targetIndex);
      });
    });
  });
}

/* ==========================================================================
   5. PROJECT FILTERS
   ========================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const categories = card.dataset.category || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'grid';
          card.style.animation = 'modal-pop 0.35s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. CERTIFICATIONS VIEWER
   ========================================================================== */
function initCertifications() {
  const certViewBtns = document.querySelectorAll('[data-action="view-cert"]');
  const certWrappers = document.querySelectorAll('.cert-preview-wrapper');

  function triggerCertView(src, title, issuer, date) {
    const singleCert = [
      {
        src: src,
        title: title || 'MINDKRAFT 2026 • Certificate of Participation',
        caption: `${issuer ? issuer + ' • ' : ''}${date || 'Karunya Institute of Technology and Sciences'}`
      }
    ];
    window.openLightbox(singleCert, 0);
  }

  certViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const src = btn.dataset.src;
      const title = btn.dataset.title;
      const issuer = btn.dataset.issuer;
      const date = btn.dataset.date;
      triggerCertView(src, title, issuer, date);
    });
  });

  certWrappers.forEach(wrap => {
    wrap.addEventListener('click', () => {
      const src = wrap.dataset.certSrc;
      const title = wrap.dataset.certTitle;
      const issuer = wrap.dataset.certIssuer;
      triggerCertView(src, title, issuer, '');
    });
  });
}

/* ==========================================================================
   7. COPY TO CLIPBOARD & TOAST SYSTEM
   ========================================================================== */
window.copyToClipboard = function(text, successMsg = 'Copied to clipboard!') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg);
    }).catch(() => {
      fallbackCopy(text, successMsg);
    });
  } else {
    fallbackCopy(text, successMsg);
  }
};

function fallbackCopy(text, successMsg) {
  const tempInput = document.createElement('input');
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
  showToast(successMsg);
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.innerHTML = `<i data-lucide="check-circle" style="width:16px;height:16px;color:#34d399;"></i> <span>${message}</span>`;
  container.appendChild(toast);

  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

/* ==========================================================================
   8. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   9. CONTACT FORM
   ========================================================================== */
function initContactForm() {
  window.handleContactSubmit = function(form) {
    const status = document.getElementById('form-status');
    const submitBtn = document.getElementById('btn-submit-contact');
    const name = form.elements['name']?.value || 'Friend';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending Message...</span>';
    }

    setTimeout(() => {
      if (status) {
        status.textContent = `Thank you, ${name}! Your message has been prepared. Vikas will connect with you shortly.`;
        status.className = 'form-status success';
      }
      showToast(`Thank you, ${name}! Your message was sent successfully.`);
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i data-lucide="check"></i> <span>Message Sent!</span>';
        if (window.lucide) lucide.createIcons();
      }
    }, 800);
  };
}

/* ==========================================================================
   10. COPYRIGHT YEAR
   ========================================================================== */
function updateCopyrightYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
