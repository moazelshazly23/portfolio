/* =========================================================
   Moaz ElShazly — Portfolio Script
   Loading screen, typing effect, nav behaviour, skill bars,
   project filtering, contact form, scroll-to-top
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- AOS init ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }

  /* ---------- Loading screen ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('is-hidden'), 350);
  });
  // Fallback in case 'load' already fired
  if (document.readyState === 'complete') {
    setTimeout(() => loader && loader.classList.add('is-hidden'), 350);
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Cursor glow (desktop) ---------- */
  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* ---------- Navbar scroll state + active tab ---------- */
  const navbar = document.getElementById('navbar');
  const navtabs = document.querySelectorAll('.navtab');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');
  const sections = document.querySelectorAll('main section[id]');

  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }

    // Scroll-to-top visibility
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 500);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setActiveTab = (id) => {
    navtabs.forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('href') === `#${id}`);
    });
  };

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('is-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    [...mobileLinks].forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Typing effect (hero role) ---------- */
  const typedEl = document.getElementById('typedRole');
  const roles = [
    'Frontend Developer',
    'Machine Intelligence Student',
    'UI/UX Enthusiast',
    'Lifelong Learner',
  ];

  if (typedEl) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    const TYPE_SPEED = 65;
    const DELETE_SPEED = 35;
    const HOLD_TIME = 1600;

    const tick = () => {
      const currentRole = roles[roleIndex];

      if (!isDeleting) {
        charIndex++;
        typedEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(tick, HOLD_TIME);
          return;
        }
      } else {
        charIndex--;
        typedEl.textContent = currentRole.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }

      setTimeout(tick, isDeleting ? DELETE_SPEED : TYPE_SPEED);
    };

    // Start fresh after the initial static "Frontend Developer" is shown briefly
    charIndex = roles[0].length;
    setTimeout(() => {
      isDeleting = true;
      tick();
    }, HOLD_TIME);
  }

  /* ---------- Animated skill bars ---------- */
  const skillFills = document.querySelectorAll('.skill__fill');
  if ('IntersectionObserver' in window && skillFills.length) {
    const skillObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.width = el.dataset.width + '%';
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    skillFills.forEach((fill) => skillObserver.observe(fill));
  } else {
    skillFills.forEach((fill) => (fill.style.width = fill.dataset.width + '%'));
  }

  /* ---------- Animated stat counters ---------- */
  const statNums = document.querySelectorAll('.stat-card__num');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && statNums.length) {
    const statObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNums.forEach((num) => statObserver.observe(num));
  }

  /* ---------- Project filtering ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
      });
    });
  });

  /* ---------- Contact form (front-end only, no backend) ---------- */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        formStatus.textContent = 'Please fill in all fields before sending.';
        formStatus.classList.remove('is-success');
        return;
      }

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="btn__label"><i class="fa-solid fa-spinner fa-spin"></i> Sending...</span>';
      submitBtn.disabled = true;

      // Simulated send — replace with a real endpoint (e.g. Formspree) when ready.
      setTimeout(() => {
        formStatus.textContent = 'Thanks for reaching out! Your message has been noted — I\u2019ll get back to you soon.';
        formStatus.classList.add('is-success');
        submitBtn.innerHTML = originalLabel;
        submitBtn.disabled = false;
        form.reset();
      }, 900);
    });
  }

  /* ---------- Scroll to top ---------- */
  var scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
