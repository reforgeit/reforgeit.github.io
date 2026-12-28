/**
 * Main JavaScript for World-Class UI/UX Enhancement
 * Handles scroll detection, animations, and interactions
 */

(function() {
  'use strict';

  // ==========================================================================
  // SCROLL DETECTION - Header enhancement on scroll
  // ==========================================================================

  const header = document.querySelector('.site-header');

  const scrollIndicator = document.querySelector('.scroll-indicator');

  if (header || scrollIndicator) {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;

      // Header enhancement
      if (header) {
        if (scrolled) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }

      // Hide scroll indicator after scrolling
      if (scrollIndicator) {
        if (window.scrollY > 50) {
          scrollIndicator.classList.add('hidden');
        } else {
          scrollIndicator.classList.remove('hidden');
        }
      }
    };

    // Use passive listener for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Check initial state
    handleScroll();
  }

  // ==========================================================================
  // REDUCED MOTION - Respect user preferences
  // ==========================================================================

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Helper function to check if motion is allowed
  function motionAllowed() {
    return !prefersReducedMotion.matches;
  }

  // ==========================================================================
  // MOBILE NAVIGATION (Phase 5)
  // Hamburger menu toggle with accessibility
  // ==========================================================================

  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const mobileNavClose = document.querySelector('.mobile-nav-close');
  const mobileNavTitle = document.querySelector('.mobile-nav-title');

  // Get all focusable elements in mobile nav
  const mobileNavFocusable = mobileNav ? mobileNav.querySelectorAll('a, button') : [];

  if (hamburger && mobileNav) {
    let savedScrollY = 0;

    // Set initial tabindex to -1 (nav starts hidden)
    mobileNavFocusable.forEach(el => el.setAttribute('tabindex', '-1'));

    function openNav() {
      savedScrollY = window.scrollY;
      hamburger.setAttribute('aria-expanded', 'true');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.style.top = `-${savedScrollY}px`;
      document.body.classList.add('nav-open');
      // Make focusable elements tabbable
      mobileNavFocusable.forEach(el => el.removeAttribute('tabindex'));
      // Focus first nav link for accessibility
      if (mobileNavLinks.length > 0) {
        mobileNavLinks[0].focus();
      }
    }

    function closeNav() {
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('nav-open');
      document.body.style.top = '';
      window.scrollTo(0, savedScrollY);
      // Remove from tab order when hidden
      mobileNavFocusable.forEach(el => el.setAttribute('tabindex', '-1'));
    }

    function toggleNav() {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    }

    // Click handler
    hamburger.addEventListener('click', toggleNav);

    // Close on nav link click
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', closeNav);
    });

    // Close button handler
    if (mobileNavClose) {
      mobileNavClose.addEventListener('click', () => {
        closeNav();
        hamburger.focus();
      });
    }

    // Title button closes menu
    if (mobileNavTitle) {
      mobileNavTitle.addEventListener('click', () => {
        closeNav();
        hamburger.focus();
      });
    }

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburger.getAttribute('aria-expanded') === 'true') {
        closeNav();
        hamburger.focus();
      }
    });

    // Close on click outside the drawer
    mobileNav.addEventListener('click', (e) => {
      if (!e.target.closest('.mobile-nav-drawer')) {
        closeNav();
      }
    });
  }

  // ==========================================================================
  // HERO TYPING ANIMATION (Phase 4)
  // Character-by-character typing effect for hero headline
  // ==========================================================================

  const typedTextEl = document.querySelector('.typed-text');

  if (typedTextEl && motionAllowed()) {
    const roles = [
      typedTextEl.textContent.trim(),
      'Senior DevSecOps',
      'Platform Engineer',
      'Cloud Engineer',
      'Technical Lead',
    ];

    const navType = performance.getEntriesByType('navigation')[0]?.type;
    const TYPING_SPEED = 50;   // ms per char typed
    const DELETING_SPEED = 30; // ms per char deleted
    const PAUSE_AFTER_TYPE = 2500; // ms to display before deleting
    const PAUSE_BEFORE_TYPE = 400; // ms after deletion before typing next

    let roleIndex = 0;

    function typeRole(text, onDone) {
      typedTextEl.textContent = '';
      let i = 0;
      function step() {
        if (i < text.length) {
          typedTextEl.textContent += text.charAt(i++);
          setTimeout(step, TYPING_SPEED);
        } else {
          onDone();
        }
      }
      step();
    }

    function deleteRole(onDone) {
      function step() {
        const current = typedTextEl.textContent;
        if (current.length > 0) {
          typedTextEl.textContent = current.slice(0, -1);
          setTimeout(step, DELETING_SPEED);
        } else {
          onDone();
        }
      }
      step();
    }

    function cycle() {
      const text = roles[roleIndex % roles.length];
      typeRole(text, () => {
        setTimeout(() => {
          deleteRole(() => {
            roleIndex++;
            setTimeout(cycle, PAUSE_BEFORE_TYPE);
          });
        }, PAUSE_AFTER_TYPE);
      });
    }

    if (navType !== 'back_forward') {
      typedTextEl.textContent = '';
      setTimeout(cycle, 300);
    }
  }

  // ==========================================================================
  // HERO STAGGERED ENTRANCE (Phase 4)
  // Animate hero elements in sequence
  // ==========================================================================

  if (motionAllowed()) {
    const heroElements = document.querySelectorAll('.hero .animate-on-scroll');
    const staggerDelay = 200; // ms between each element

    heroElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-in');
      }, index * staggerDelay);
    });
  } else {
    // Show immediately if motion is reduced
    document.querySelectorAll('.hero .animate-on-scroll').forEach(el => {
      el.classList.add('animate-in');
    });
  }

  // ==========================================================================
  // AUTO-STAGGER PAGE CONTENT (Phase 3)
  // Automatically add animate-on-scroll to page content sections
  // ==========================================================================

  const contentRoot = document.querySelector('.page-content .page-body') || document.querySelector('.page-content .wrapper');
  if (contentRoot && motionAllowed()) {
    const contentElements = contentRoot.querySelectorAll(
      ':scope > h2, :scope > h3, :scope > p, :scope > ul, :scope > ol, :scope > hr, ' +
      ':scope > .card, :scope > .card-grid, :scope > .card-grid--3, :scope > .stats-grid, ' +
      ':scope > .service-card, :scope > .timeline, :scope > .contact-grid, ' +
      ':scope > .skill-groups, :scope > .callout, :scope > .info-table, ' +
      ':scope > .section-actions, :scope > .btn'
    );
    let staggerIndex = 1;

    contentElements.forEach((el) => {
      el.classList.add('animate-on-scroll');
      el.setAttribute('data-stagger', Math.min(staggerIndex, 6));
      staggerIndex++;
      // Reset stagger after hr or section headings
      if (el.tagName === 'HR' || el.tagName === 'H2') {
        staggerIndex = 1;
      }
    });
  }

  // ==========================================================================
  // INTERSECTION OBSERVER - Scroll-triggered animations (Phase 3)
  // Animates elements as they enter the viewport
  // ==========================================================================

  if ('IntersectionObserver' in window && motionAllowed()) {
    // Exclude hero elements (already handled above)
    const animateOnScroll = document.querySelectorAll('.animate-on-scroll:not(.hero .animate-on-scroll)');

    if (animateOnScroll.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target); // Only animate once
          }
        });
      }, {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px'
      });

      animateOnScroll.forEach(el => observer.observe(el));
    }
  } else if (!motionAllowed()) {
    // If reduced motion, show all immediately
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      el.classList.add('animate-in');
    });
  }

})();
