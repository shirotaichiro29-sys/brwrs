/* =====================
   BREWER'S GROUND COFFEE SHOP
   script.js
   ===================== */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================
     NAVBAR: Scroll effect + Active link
     ===================== */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  function updateNavbar() {
    const scrollY = window.scrollY;

    // Add scrolled class
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active section highlight
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.dataset.section === currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  /* =====================
     MOBILE HAMBURGER MENU
     ===================== */
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navList.classList.toggle('open');
    document.body.style.overflow = navList.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu on link click
  navList.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navList.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  /* =====================
     MENU TABS
     ===================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuGrids = document.querySelectorAll('.menu-grid');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      // Update buttons
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update grids
      menuGrids.forEach(grid => {
        grid.classList.remove('active');
        if (grid.id === `tab-${targetTab}`) {
          grid.classList.add('active');
        }
      });
    });
  });

  /* =====================
     SCROLL REVEAL ANIMATION
     ===================== */
  const revealElements = document.querySelectorAll(
    '.about-inner > *, .menu-header, .menu-tabs, .contact-inner > *'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 0);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.12}s`;
    revealObserver.observe(el);
  });

  /* =====================
     MENU CARD HOVER TILT
     ===================== */
  const menuCards = document.querySelectorAll('.menu-card');

  menuCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* =====================
     CONTACT FORM
     ===================== */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('.btn-primary');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.7';
    btn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      formSuccess.classList.add('show');
      contactForm.reset();
      btn.textContent = originalText;
      btn.style.opacity = '';
      btn.disabled = false;

      setTimeout(() => {
        formSuccess.classList.remove('show');
      }, 5000);
    }, 1200);
  });

  /* =====================
     SMOOTH ANCHOR SCROLL
     ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 70;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* =====================
     NAV LOGO click → top
     ===================== */
  document.querySelector('.nav-logo').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* =====================
     HOME TITLE — subtle parallax
     ===================== */
  const homeTitle = document.querySelector('.home-title');
  const homeSection = document.getElementById('home');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const homeHeight = homeSection.offsetHeight;
    if (scrollY < homeHeight && homeTitle) {
      const progress = scrollY / homeHeight;
      homeTitle.style.transform = `translateY(${progress * 40}px)`;
      homeTitle.style.opacity = `${1 - progress * 1.6}`;
    }
  }, { passive: true });

  /* =====================
     VALUE TAGS — stagger entrance
     ===================== */
  const valueTags = document.querySelectorAll('.value-tag');
  valueTags.forEach((tag, i) => {
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(12px)';
    tag.style.transition = `opacity 0.4s ease ${i * 0.08}s, transform 0.4s ease ${i * 0.08}s, background 0.3s, color 0.3s, border-color 0.3s`;
  });

  const valueObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        valueTags.forEach(tag => {
          tag.style.opacity = '1';
          tag.style.transform = 'translateY(0)';
        });
        valueObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const valuesContainer = document.querySelector('.about-values');
  if (valuesContainer) valueObserver.observe(valuesContainer);

});