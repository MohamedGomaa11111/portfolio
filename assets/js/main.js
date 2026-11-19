/**
 * Mohamed Gomaa - Portfolio Interactive Engine
 * Production-ready Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. PRELOADER
     ========================================================================== */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add('loaded');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 600);
      }
    }, 1200);
  });
  // Fallback if load already fired
  if (document.readyState === 'complete') {
    setTimeout(() => {
      if (preloader) preloader.classList.add('loaded');
    }, 1000);
  }

  /* ==========================================================================
     2. NAVBAR SCROLL & MOBILE TOGGLE
     ========================================================================== */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navMenu.classList.remove('open');
      }
    });
  }

  // Active navigation link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 140;
      const sectionId = current.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);
      
      if (matchingLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  });

  /* ==========================================================================
     3. TYPING EFFECT
     ========================================================================== */
  const typingElement = document.querySelector('.typing-text');
  if (typingElement) {
    const roles = [
      "Data Analyst",
      "BI & SQL Specialist",
      "Python Developer",
      "Dashboard Designer",
      "ETL & Data Modeler"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeLoop() {
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 110;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1800; // Pause at full word
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 400; // Pause before typing new word
      }

      setTimeout(typeLoop, typingSpeed);
    }

    typeLoop();
  }

  /* ==========================================================================
     4. HERO PARTICLES CANVAS (Subtle Amber Glow)
     ========================================================================== */
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = canvas.parentElement.offsetHeight;

    window.addEventListener('resize', () => {
      if (canvas.parentElement) {
        width = canvas.width = window.innerWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 30), 45);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 87, 34, ${this.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(255, 138, 0, 0.4)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 87, 34, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }

  /* ==========================================================================
     5. HERO 3D CARD TILT
     ========================================================================== */
  const photoCard = document.getElementById('hero-photo-card');
  if (photoCard) {
    photoCard.addEventListener('mousemove', (e) => {
      const rect = photoCard.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = (-y / rect.height) * 14;
      const rotateY = (x / rect.width) * 14;
      photoCard.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    photoCard.addEventListener('mouseleave', () => {
      photoCard.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
    });
  }

  /* ==========================================================================
     6. SERVICES MOUSE SPOTLIGHT (Reference 3 Aesthetic)
     ========================================================================== */
  const serviceCards = document.querySelectorAll('.service-card');
  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ==========================================================================
     7. SCROLL REVEAL (IntersectionObserver)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================================================
     8. KPI COUNTER ANIMATION
     ========================================================================== */
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersAnimated) {
        countersAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.4 });

  if (counters.length > 0) {
    counterObserver.observe(counters[0].closest('.kpi-counters-grid') || counters[0]);
  }

  function animateCounters() {
    counters.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-target'));
      const isFloat = target % 1 !== 0;
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (easeOutQuad)
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        const currentVal = easeProgress * target;

        counter.textContent = isFloat ? currentVal.toFixed(2) : Math.floor(currentVal);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = isFloat ? target.toFixed(2) : target;
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  /* ==========================================================================
     9. PROJECT FILTERING SYSTEM
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.96)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  /* ==========================================================================
     10. CASE STUDY MODAL ENGINE
     ========================================================================== */
  const modal = document.getElementById('case-study-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalTechList = document.getElementById('modal-tech-list');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalApproach = document.getElementById('modal-approach');
  const modalImpact = document.getElementById('modal-impact');
  const modalArchDesc = document.getElementById('modal-arch-desc');
  const modalArchComponents = document.getElementById('modal-arch-components');
  const modalGallery = document.getElementById('modal-gallery');
  const modalFindingsList = document.getElementById('modal-findings-list');
  const modalPdfLink = document.getElementById('modal-pdf-link');
  const modalGithubLink = document.getElementById('modal-github-link');
  const modalTabBtns = document.querySelectorAll('.modal-tab-btn');
  const modalTabPanes = document.querySelectorAll('.modal-tab-pane');

  function openModal(projectId) {
    const data = window.caseStudiesData ? window.caseStudiesData[projectId] : null;
    if (!data) return;

    modalCategory.textContent = data.category || 'Data Analytics';
    modalTitle.textContent = data.title;
    
    // Tech badges
    modalTechList.innerHTML = '';
    (data.techStack || []).forEach(tech => {
      const span = document.createElement('span');
      span.className = 'tech-badge';
      span.textContent = tech;
      modalTechList.appendChild(span);
    });

    // Overview
    modalChallenge.textContent = data.overview.challenge || '';
    modalApproach.textContent = data.overview.approach || '';
    modalImpact.textContent = data.overview.impact || '';

    // Architecture
    modalArchDesc.textContent = data.architecture.description || '';
    modalArchComponents.innerHTML = '';
    (data.architecture.components || []).forEach(comp => {
      const li = document.createElement('li');
      li.textContent = comp;
      modalArchComponents.appendChild(li);
    });

    // Visuals gallery
    modalGallery.innerHTML = '';
    (data.visuals || []).forEach(vis => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.innerHTML = `
        <img src="${vis.src}" alt="${vis.caption}" loading="lazy">
        <div class="gallery-caption">${vis.caption}</div>
      `;
      item.addEventListener('click', () => {
        openLightbox(vis.src);
      });
      modalGallery.appendChild(item);
    });

    // Findings
    modalFindingsList.innerHTML = '';
    (data.findings || []).forEach(f => {
      const li = document.createElement('li');
      li.textContent = f;
      modalFindingsList.appendChild(li);
    });

    // Links
    if (data.pdfDoc) {
      modalPdfLink.href = data.pdfDoc;
      modalPdfLink.style.display = 'inline-flex';
    } else {
      modalPdfLink.style.display = 'none';
    }

    if (data.github) {
      modalGithubLink.href = data.github;
      modalGithubLink.style.display = 'inline-flex';
    } else {
      modalGithubLink.style.display = 'none';
    }

    // Reset to first tab
    modalTabBtns.forEach(b => b.classList.remove('active'));
    modalTabPanes.forEach(p => p.classList.remove('active'));
    document.querySelector('.modal-tab-btn[data-tab="overview"]').classList.add('active');
    document.getElementById('tab-overview').classList.add('active');

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Trigger buttons in cards
  document.querySelectorAll('.btn-open-case-study, .project-view-link').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const card = trigger.closest('.project-card');
      const projectId = trigger.getAttribute('data-project') || (card ? card.getAttribute('data-project') : null);
      if (projectId) openModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Modal tab switching
  modalTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      modalTabBtns.forEach(b => b.classList.remove('active'));
      modalTabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const pane = document.getElementById(`tab-${targetTab}`);
      if (pane) pane.classList.add('active');
    });
  });

  /* ==========================================================================
     11. LIGHTBOX SYSTEM
     ========================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Escape key closes modals/lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeModal();
    }
  });

  /* ==========================================================================
     12. BILINGUAL LANGUAGE TOGGLE (EN / AR)
     ========================================================================== */
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  let currentLang = localStorage.getItem('mg_portfolio_lang') || 'EN';

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('mg_portfolio_lang', lang);

    if (lang === 'AR') {
      document.body.classList.add('rtl');
      document.documentElement.setAttribute('dir', 'rtl');
      document.documentElement.setAttribute('lang', 'ar');
      if (langLabel) langLabel.textContent = 'EN';
    } else {
      document.body.classList.remove('rtl');
      document.documentElement.setAttribute('dir', 'ltr');
      document.documentElement.setAttribute('lang', 'en');
      if (langLabel) langLabel.textContent = 'AR';
    }

    // Swap text on all elements with data-en and data-ar
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      el.textContent = lang === 'AR' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'EN' ? 'AR' : 'EN');
    });
  }

  // Init language if saved
  if (currentLang === 'AR') {
    applyLanguage('AR');
  }

  /* ==========================================================================
     13. CONTACT FORM SUBMISSION (Mailto Handler)
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      const mailtoUrl = `mailto:mohamed.gomaa.da@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Sender Name: " + name + "\nSender Email: " + email + "\n\nMessage:\n" + message)}`;
      window.location.href = mailtoUrl;
    });
  }

  /* ==========================================================================
     14. BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
