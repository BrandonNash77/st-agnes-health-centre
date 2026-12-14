// scripts.js - St. Agnes Health Centre
document.addEventListener('DOMContentLoaded', function () {

  // ========== LEGAL FOOTER LINKS ==========
  document.querySelectorAll('.footer-bottom').forEach(function (bottom) {
    if (bottom.querySelector('.footer-policies')) return;
    const nav = document.createElement('nav');
    nav.className = 'footer-policies';
    nav.setAttribute('aria-label', 'Legal policies');
    nav.innerHTML = '<a href="privacy-policy.html">Privacy Policy</a>' +
      '<a href="terms-and-conditions.html">Terms</a>' +
      '<a href="cookie-policy.html">Cookie Policy</a>' +
      '<a href="refund-policy.html">Refund Policy</a>';
    bottom.appendChild(nav);
  });

  // ========== UNCONFIGURED SOCIAL PLACEHOLDERS ==========
  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    if (!link.classList.contains('navbar-brand') && !link.id) {
      const label = link.getAttribute('aria-label');
      if (label === 'Facebook' || label === 'Twitter' || label === 'Instagram') {
        const placeholder = document.createElement('span');
        placeholder.className = 'footer-social-placeholder';
        placeholder.setAttribute('aria-hidden', 'true');
        placeholder.innerHTML = link.innerHTML;
        link.replaceWith(placeholder);
      }
    }
  });
  document.querySelectorAll('a.navbar-brand[href="#"]').forEach(function (link) {
    link.setAttribute('href', 'index.html');
  });

  // ========== COOKIE AND EMBED CONSENT ==========
  const consentKey = 'cookieConsent';
  let cookieChoice = localStorage.getItem(consentKey);

  function loadAcceptedEmbeds() {
    document.querySelectorAll('iframe[data-cookie-embed]').forEach(function (iframe) {
      if (iframe.src === 'about:blank' || !iframe.src) {
        const dataSrc = iframe.getAttribute('data-src');
        if (dataSrc) iframe.src = dataSrc;
      }
    });

    const calendar = document.querySelector('.calendly-inline-widget');
    if (calendar && !document.querySelector('script[data-calendly]')) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      script.dataset.calendly = 'true';
      script.onerror = function () {
        console.error('Failed to load the Calendly booking widget.');
      };
      document.body.appendChild(script);
    }
  }

  function showCookieBanner() {
    if (document.getElementById('cookie-consent-banner')) return;
    const banner = document.createElement('aside');
    banner.id = 'cookie-consent-banner';
    banner.className = 'cookie-consent-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie and embed consent');
    banner.innerHTML = '<div class="cookie-consent-copy"><strong>Privacy choices</strong><p>Choose whether to allow Google Maps or Calendly content, which may use cookies or collect usage data.</p></div><div class="cookie-consent-actions"><button type="button" id="cookie-reject">Reject optional content</button><button type="button" id="cookie-accept">Allow optional content</button></div>';
    document.body.appendChild(banner);

    document.getElementById('cookie-reject').addEventListener('click', function () {
      localStorage.setItem(consentKey, 'rejected');
      cookieChoice = 'rejected';
      banner.remove();
    });
    document.getElementById('cookie-accept').addEventListener('click', function () {
      localStorage.setItem(consentKey, 'accepted');
      cookieChoice = 'accepted';
      banner.remove();
      loadAcceptedEmbeds();
    });
  }

  if (cookieChoice === 'accepted') {
    loadAcceptedEmbeds();
  } else if (!cookieChoice) {
    showCookieBanner();
  }

  // ========== SCROLL REVEAL ANIMATIONS ==========
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    if (!('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }
  initScrollReveal();

  // Keep fixed contact shortcuts clear of visible primary actions on small screens.
  const primaryActions = document.querySelectorAll('.hero-actions .btn-primary-custom, .cta-band .btn-primary-custom, .contact-section .btn-primary-custom, .btn-cta-book');
  if ('IntersectionObserver' in window && primaryActions.length) {
    const visibleActions = new Set();
    const actionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          visibleActions.add(entry.target);
        } else {
          visibleActions.delete(entry.target);
        }
      });
      document.body.classList.toggle('has-visible-primary-action', visibleActions.size > 0);
    }, { threshold: 0.1 });

    primaryActions.forEach(action => actionObserver.observe(action));
  }

  // ========== NAVBAR HIDE ON SCROLL ==========
  (function () {
    const nav = document.getElementById('mainNavbar');
    if (!nav) return;

    let lastScroll = window.pageYOffset || document.documentElement.scrollTop;
    let ticking = false;

    window.addEventListener('scroll', () => {
      const current = window.pageYOffset || document.documentElement.scrollTop;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (current > lastScroll && current > 100) {
            nav.classList.add('navbar-hidden');
          } else {
            nav.classList.remove('navbar-hidden');
          }
          nav.classList.toggle('navbar-scrolled', current > 24);
          lastScroll = current <= 0 ? 0 : current;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  })();

  // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href.startsWith('#') === false) return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('mainNavbar')?.offsetHeight || 72;
        const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ========== SIDEBAR MOBILE MENU ==========
  function openSidebarMenu() {
    const sidebar = document.getElementById('sidebarMenu');
    const overlay = document.getElementById('sidebarMenuOverlay');
    if (!sidebar) return;

    document.body.classList.add('sidebar-open');
    if (sidebar) sidebar.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    const focusable = sidebar.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])');
    if (focusable.length) focusable[0].focus();

    function handleKey(e) {
      if (e.key === 'Escape') {
        closeSidebarMenu();
        return;
      }

      if (e.key === 'Tab' && focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    sidebar.__keyHandler = handleKey;
    document.addEventListener('keydown', handleKey);
  }

  function closeSidebarMenu() {
    document.body.classList.remove('sidebar-open');
    const sidebar = document.getElementById('sidebarMenu');
    const overlay = document.getElementById('sidebarMenuOverlay');
    if (sidebar) {
      sidebar.classList.remove('active');
      if (sidebar.__keyHandler) {
        document.removeEventListener('keydown', sidebar.__keyHandler);
        delete sidebar.__keyHandler;
      }
    }
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
    if (navbarHamburger && window.innerWidth <= 991) {
      navbarHamburger.setAttribute('aria-expanded', 'false');
      navbarHamburger.focus();
    }
  }

  // Sidebar close button
  const closeBtn = document.getElementById('sidebarMenuClose');
  if (closeBtn) closeBtn.addEventListener('click', closeSidebarMenu);

  // Overlay click closes sidebar
  const overlay = document.getElementById('sidebarMenuOverlay');
  if (overlay) overlay.addEventListener('click', closeSidebarMenu);

  // Sidebar links: close menu then navigate
  document.querySelectorAll('#sidebarMenu a').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href') || '';
      if (href.startsWith('tel:') || href.startsWith('mailto:')) {
        closeSidebarMenu();
        return;
      }
      e.preventDefault();
      closeSidebarMenu();
      setTimeout(() => {
        if (href.startsWith('#')) {
          const id = href.slice(1);
          if (id) {
            const target = document.getElementById(id);
            if (target) {
              const navHeight = document.getElementById('mainNavbar')?.offsetHeight || 72;
              const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
              window.scrollTo({ top, behavior: 'smooth' });
              return;
            }
          }
          location.hash = href;
        } else if (href) {
          window.location.href = href;
        }
      }, 300);
    });
  });

  // Navbar hamburger toggles sidebar
  const navbarHamburger = document.getElementById('navbarHamburgerBtn');
  if (navbarHamburger) {
    navbarHamburger.setAttribute('aria-controls', 'sidebarMenu');
    navbarHamburger.setAttribute('aria-expanded', 'false');
    navbarHamburger.addEventListener('click', function (e) {
      e.preventDefault();
      const expanded = this.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeSidebarMenu();
        this.setAttribute('aria-expanded', 'false');
      } else {
        openSidebarMenu();
        this.setAttribute('aria-expanded', 'true');
      }
    });
  }

  // Sync ARIA state when sidebar closes
  if (overlay) overlay.addEventListener('click', () => {
    if (navbarHamburger) navbarHamburger.setAttribute('aria-expanded', 'false');
  });
  if (closeBtn) closeBtn.addEventListener('click', () => {
    if (navbarHamburger) navbarHamburger.setAttribute('aria-expanded', 'false');
  });

  // Close sidebar on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 991) closeSidebarMenu();
  });

  // ========== SEARCH MODAL ==========
  const searchBtn = document.getElementById('search-button');
  const modalSearchInput = document.getElementById('modal-site-search');
  const modalSearchForm = document.getElementById('modal-search-form');
  let searchModal;

  if (searchBtn) {
    const modalEl = document.getElementById('searchModal');
    if (modalEl && typeof bootstrap !== 'undefined') {
      searchModal = new bootstrap.Modal(modalEl);
      searchBtn.addEventListener('click', () => {
        searchModal.show();
        setTimeout(() => { if (modalSearchInput) modalSearchInput.focus(); }, 200);
      });
    }
  }

  if (modalSearchForm) {
    modalSearchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const q = (modalSearchInput && modalSearchInput.value) ? modalSearchInput.value.trim() : '';
      if (!q) {
        if (modalSearchInput) modalSearchInput.focus();
        return;
      }
      if (searchModal) searchModal.hide();
      const params = new URLSearchParams({ q });
      window.location.href = `services.html?${params.toString()}`;
    });
  }

  // ========== FOOTER NEWSLETTER ==========
  const footerForm = document.getElementById('footer-newsletter-form');
  const footerEmail = document.getElementById('footer-newsletter-email');
  const footerMsg = document.getElementById('footer-newsletter-message');
  const footerConsent = document.getElementById('footer-newsletter-consent');
  if (footerForm && footerEmail) {
    footerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (footerConsent && !footerConsent.checked) {
        if (footerMsg) footerMsg.textContent = 'Please give your consent before subscribing.';
        return;
      }
      const email = (footerEmail.value || '').trim();
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const lang = localStorage.getItem('lang') || 'en';
      if (!emailRe.test(email)) {
        if (footerMsg) footerMsg.textContent = (translations[lang] && translations[lang]['newsletter.invalid']) || 'Invalid email';
        return;
      }
      const subs = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
      if (!subs.includes(email)) subs.push(email);
      localStorage.setItem('newsletterSubscribers', JSON.stringify(subs));
      if (footerMsg) footerMsg.textContent = (translations[lang] && translations[lang]['newsletter.success']) || 'Subscribed';
      footerEmail.value = '';
      setTimeout(() => { if (footerMsg) footerMsg.textContent = ''; }, 4000);
    });
  }

  // ========== PASSWORD TOGGLES ==========
  function installPasswordToggles(scope) {
    scope = scope || document;
    scope.querySelectorAll('input[type="password"]').forEach(input => {
      if (input.__hasToggle) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm btn-outline-secondary ms-2 pw-visibility-toggle';
      btn.style.verticalAlign = 'middle';
      btn.textContent = 'Show';
      btn.addEventListener('click', () => {
        if (input.type === 'password') {
          input.type = 'text';
          btn.textContent = 'Hide';
        } else {
          input.type = 'password';
          btn.textContent = 'Show';
        }
        input.focus();
      });
      if (input.parentNode) input.parentNode.appendChild(btn);
      input.__hasToggle = true;
    });
  }
  installPasswordToggles(document);

  // ========== ACTIVE NAV LINK HIGHLIGHT ==========
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  function highlightNavOnScroll() {
    const scrollPos = window.pageYOffset + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // ========== WHY CHOOSE US ACCORDION ==========
  document.querySelectorAll('.why-accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', function () {
      const item = this.closest('.why-accordion-item');
      const content = item.querySelector('.why-accordion-content');
      const isActive = item.classList.contains('active');

      // Close all other items
      document.querySelectorAll('.why-accordion-item.active').forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          other.querySelector('.why-accordion-trigger').setAttribute('aria-expanded', 'false');
          other.querySelector('.why-accordion-content').style.maxHeight = '0';
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        this.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = '0';
      } else {
        item.classList.add('active');
        this.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
});
