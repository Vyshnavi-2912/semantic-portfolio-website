document.addEventListener('DOMContentLoaded', () => {
  // 1. Highlight Active Nav Item
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('nav a');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    // Normalize path checks
    if (currentPath.endsWith(href) || 
        (currentPath === '/' && href === 'index.html') ||
        (currentPath.endsWith('/') && href === 'index.html')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });

  // 2. Mobile Menu Toggle & Accessibility
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('nav');
  const body = document.body;
  
  // Create overlay if not present
  let overlay = document.querySelector('.nav-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    body.appendChild(overlay);
  }

  function toggleMenu() {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !isExpanded);
    mainNav.classList.toggle('active');
    overlay.classList.toggle('active');
    body.style.overflow = isExpanded ? '' : 'hidden'; // Prevents background scroll
    
    if (!isExpanded) {
      // Focus on first navigation item when menu opens
      const firstLink = mainNav.querySelector('a');
      if (firstLink) setTimeout(() => firstLink.focus(), 150);
    } else {
      menuToggle.focus();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Escape key closes menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('active')) {
        toggleMenu();
      }
    });

    // Trap Focus in Mobile Menu when open
    mainNav.addEventListener('keydown', (e) => {
      if (!mainNav.classList.contains('active')) return;
      
      const focusableElements = mainNav.querySelectorAll('a, button');
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      
      if (e.key === 'Tab') {
        if (e.shiftKey) { // Shift + Tab
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else { // Tab
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    });
  }

  // 3. Header Scrolled Shadow Effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header.style.backgroundColor = 'rgba(3, 7, 18, 0.95)';
      header.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.5)';
    } else {
      header.style.backgroundColor = 'rgba(3, 7, 18, 0.85)';
      header.style.boxShadow = 'none';
    }
  });

  // 4. Accessible Skip-to-content focus positioning
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', (e) => {
      const target = document.querySelector(skipLink.getAttribute('href'));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus();
      }
    });
  }

  // 5. Contact Form Validator (conditional execution)
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const alertContainer = document.getElementById('form-status-alert');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      alertContainer.style.display = 'none';
      alertContainer.className = 'form-status-alert';
      alertContainer.innerHTML = '';
      
      let isValid = true;
      
      // Validate Name
      const nameInput = document.getElementById('name');
      const nameError = document.getElementById('name-error');
      if (nameInput.value.trim() === '') {
        nameError.style.display = 'flex';
        nameInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      } else {
        nameError.style.display = 'none';
        nameInput.setAttribute('aria-invalid', 'false');
      }

      // Validate Email
      const emailInput = document.getElementById('email');
      const emailError = document.getElementById('email-error');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailError.style.display = 'flex';
        emailInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      } else {
        emailError.style.display = 'none';
        emailInput.setAttribute('aria-invalid', 'false');
      }

      // Validate Message
      const messageInput = document.getElementById('message');
      const messageError = document.getElementById('message-error');
      if (messageInput.value.trim() === '') {
        messageError.style.display = 'flex';
        messageInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      } else {
        messageError.style.display = 'none';
        messageInput.setAttribute('aria-invalid', 'false');
      }

      if (!isValid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending message...';
      
      setTimeout(() => {
        alertContainer.style.display = 'flex';
        alertContainer.classList.add('success');
        alertContainer.innerHTML = `
          <svg aria-hidden="true" style="width:20px;height:20px;margin-right:10px;fill:currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          <span>Thank you, Vyshnavi has received your message! We'll get back to you shortly.</span>
        `;
        
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        
        alertContainer.focus();
      }, 1500);
    });
  }
});
