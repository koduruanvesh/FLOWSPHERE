/**
 * FlowSphere AI - Main Page Controller
 * Handles mobile navbar, pricing toggles, counters, and scroll animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================
     1. Mobile Menu Toggler
     ========================================== */
  const menuToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMenu = () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    mobileNav.classList.toggle('open');
    mobileNav.setAttribute('aria-hidden', isExpanded);
    document.body.classList.toggle('no-scroll');
  };

  menuToggle.addEventListener('click', toggleMenu);

  // Close menu when a link is clicked
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // Close menu on resize to desktop view
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
      toggleMenu();
    }
  });

  /* ==========================================
     2. Pricing Switcher (Monthly / Yearly)
     ========================================== */
  const pricingSwitch = document.querySelector('.pricing-toggle-switch');
  const monthlyLabel = document.getElementById('monthly-label');
  const yearlyLabel = document.getElementById('yearly-label');
  const priceValues = document.querySelectorAll('.price-val');
  const pricePeriods = document.querySelectorAll('.price-period');

  if (pricingSwitch) {
    pricingSwitch.addEventListener('click', () => {
      const isYearly = pricingSwitch.getAttribute('aria-checked') === 'true';
      const newIsYearly = !isYearly;
      
      pricingSwitch.setAttribute('aria-checked', newIsYearly);
      
      if (newIsYearly) {
        monthlyLabel.classList.remove('active');
        yearlyLabel.classList.add('active');
      } else {
        monthlyLabel.classList.add('active');
        yearlyLabel.classList.remove('active');
      }

      // Update pricing numbers with simple scale transition
      priceValues.forEach(val => {
        const monthlyPrice = val.getAttribute('data-monthly');
        const yearlyPrice = val.getAttribute('data-yearly');
        
        val.style.transform = 'scale(0.8)';
        val.style.opacity = '0.5';
        
        setTimeout(() => {
          val.textContent = newIsYearly ? yearlyPrice : monthlyPrice;
          val.style.transform = 'scale(1)';
          val.style.opacity = '1';
        }, 150);
      });

      pricePeriods.forEach(period => {
        period.textContent = newIsYearly ? '/ yr' : '/ mo';
      });
    });
  }

  /* ==========================================
     3. Animated Statistics Counters
     ========================================== */
  const counters = document.querySelectorAll('.counter-number');
  const counterSpeed = 200; // lower is faster

  const startCounter = (counter) => {
    const target = parseFloat(counter.getAttribute('data-target'));
    const isFloat = counter.getAttribute('data-target').includes('.');
    
    let count = 0;
    const increment = target / counterSpeed;

    const updateCount = () => {
      count += increment;
      if (count < target) {
        if (isFloat) {
          counter.textContent = count.toFixed(1) + (target === 99.9 ? '%' : 'M+');
        } else {
          counter.textContent = Math.ceil(count) + (target === 15 ? 'k+' : '%');
        }
        requestAnimationFrame(updateCount);
      } else {
        if (isFloat) {
          counter.textContent = target + (target === 99.9 ? '%' : 'M+');
        } else {
          counter.textContent = target + (target === 15 ? 'k+' : '%');
        }
      }
    };

    updateCount();
  };

  /* ==========================================
     4. Intersection Observer for Scroll Effects
     ========================================== */
  const animatedElements = document.querySelectorAll('.features-grid, .pricing-grid, .testimonials-grid, .blog-grid, .contact-grid');
  
  // Set initial hidden classes for CSS scroll triggers
  animatedElements.forEach(el => el.classList.add('scroll-animate'));

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        
        // If this element contains counter values, start counter
        if (entry.target.classList.contains('counters-grid')) {
          counters.forEach(counter => startCounter(counter));
        }
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => scrollObserver.observe(el));

  // Connect counter row observer separately
  const counterRow = document.querySelector('.counters-grid');
  if (counterRow) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counters.forEach(counter => startCounter(counter));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    counterObserver.observe(counterRow);
  }
});
