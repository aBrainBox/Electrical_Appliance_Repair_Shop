/* ==========================================================================
   VoltCraft Electrical Appliance Repair Shop - Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle (Dark / Light)
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('voltcraft_theme') || 'light';

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('voltcraft_theme', theme);
    themeToggleBtns.forEach(btn => {
      btn.innerHTML = theme === 'dark' 
        ? `<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>`
        : `<svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>`;
    });
  }

  setTheme(savedTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  });

  // 2. RTL Toggle Support
  const rtlToggleBtns = document.querySelectorAll('.rtl-toggle-btn');
  const savedDir = localStorage.getItem('voltcraft_dir') || 'ltr';

  function setDirection(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem('voltcraft_dir', dir);
    rtlToggleBtns.forEach(btn => {
      btn.innerText = dir === 'rtl' ? 'LTR' : 'RTL';
    });
  }

  setDirection(savedDir);

  rtlToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir');
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      setDirection(newDir);
    });
  });

  // 3. Sticky Navbar Class on Scroll
  const navbar = document.querySelector('.navbar-custom');
  const backToTopBtn = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      if (navbar) navbar.classList.add('scrolled');
      if (backToTopBtn) backToTopBtn.classList.add('show');
    } else {
      if (navbar) navbar.classList.remove('scrolled');
      if (backToTopBtn) backToTopBtn.classList.remove('show');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Scroll Reveal Intersection Observer
  const revealElements = document.querySelectorAll('.fade-up, .fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));

  // 5. Stat Counter Animation
  const counterElements = document.querySelectorAll('[data-count]');
  let countersTriggered = false;

  function runCounters() {
    counterElements.forEach(counter => {
      const target = +counter.getAttribute('data-count');
      const duration = 2000;
      const stepTime = Math.abs(Math.floor(duration / target));
      let current = 0;

      const timer = setInterval(() => {
        current += Math.ceil(target / 50);
        if (current >= target) {
          counter.innerText = target.toLocaleString();
          clearInterval(timer);
        } else {
          counter.innerText = current.toLocaleString();
        }
      }, stepTime > 0 ? stepTime : 20);
    });
  }

  const counterSection = document.querySelector('.hero-stats, .stats-wrapper');
  if (counterSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !countersTriggered) {
        countersTriggered = true;
        runCounters();
      }
    }, { threshold: 0.3 });
    counterObserver.observe(counterSection);
  }

  // 6. Form Client-Side Validation & Interactive Alerts
  const forms = document.querySelectorAll('.volt-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const requiredInputs = form.querySelectorAll('[required]');
      
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('is-invalid');
        } else {
          input.classList.remove('is-invalid');
        }
      });

      if (isValid) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';
        
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Processing...`;
        }

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
          
          let alertBox = form.querySelector('.form-alert');
          if (!alertBox) {
            alertBox = document.createElement('div');
            alertBox.className = 'alert alert-success form-alert mt-3 fade-in visible';
            form.appendChild(alertBox);
          }
          alertBox.innerHTML = `<strong>Success!</strong> Your request has been received. Our team will contact you shortly.`;
          form.reset();
        }, 1200);
      }
    });
  });

  // 7. FAQ Live Search Filter
  const faqSearchInput = document.getElementById('faqSearchInput');
  if (faqSearchInput) {
    faqSearchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const faqItems = document.querySelectorAll('.accordion-item');

      faqItems.forEach(item => {
        const text = item.innerText.toLowerCase();
        if (text.includes(query)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // 8. Booking Form Service Type Toggle
  const methodPickup = document.getElementById('methodPickup');
  const methodDropoff = document.getElementById('methodDropoff');
  const addressFieldGroup = document.getElementById('addressFieldGroup');
  const pickupAddressInput = document.getElementById('pickupAddressInput');
  const dateLabel = document.getElementById('dateLabel');
  const submitBtnText = document.getElementById('submitBtnText');

  if (methodPickup && methodDropoff && addressFieldGroup && pickupAddressInput) {
    function handleServiceMethodChange() {
      if (methodDropoff.checked) {
        addressFieldGroup.style.display = 'none';
        pickupAddressInput.removeAttribute('required');
        if (dateLabel) dateLabel.innerText = 'Preferred Drop-off Date';
        if (submitBtnText) submitBtnText.innerText = 'Confirm Drop-off Appointment';
      } else {
        addressFieldGroup.style.display = 'block';
        pickupAddressInput.setAttribute('required', 'required');
        if (dateLabel) dateLabel.innerText = 'Preferred Pickup Date';
        if (submitBtnText) submitBtnText.innerText = 'Confirm Home Pickup Booking';
      }
    }
    methodPickup.addEventListener('change', handleServiceMethodChange);
    methodDropoff.addEventListener('change', handleServiceMethodChange);
  }
});

