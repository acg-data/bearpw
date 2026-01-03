// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuBtn = document.querySelector('[data-btn-hamburger]');
  const mobileMenuCloseBtn = document.querySelector('[data-btn-close-mobile-menu]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenu.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  }
  
  if (mobileMenuCloseBtn && mobileMenu) {
    mobileMenuCloseBtn.addEventListener('click', function() {
      mobileMenu.classList.add('hidden');
      document.body.style.overflow = '';
    });
  }
  
  // Services dropdown toggle for mobile
  const servicesBtn = document.querySelector('[data-btn-services]');
  const servicesIcon = document.querySelector('[data-services-icon]');
  const serviceLinks = document.querySelectorAll('.service-link');
  
  if (servicesBtn) {
    servicesBtn.addEventListener('click', function() {
      serviceLinks.forEach(link => {
        link.classList.toggle('hidden');
      });
      if (servicesIcon) {
        servicesIcon.style.transform = servicesIcon.style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';
      }
    });
  }
  
  // Roof types dropdown toggle for mobile
  const roofTypesBtn = document.querySelector('[data-btn-roof-types]');
  const roofTypesIcon = document.querySelector('[data-roof-types-icon]');
  const roofTypeLinks = document.querySelectorAll('.roof-type-link');
  
  if (roofTypesBtn) {
    roofTypesBtn.addEventListener('click', function() {
      roofTypeLinks.forEach(link => {
        link.classList.toggle('hidden');
      });
      if (roofTypesIcon) {
        roofTypesIcon.style.transform = roofTypesIcon.style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';
      }
    });
  }
  
  // Locations dropdown toggle for mobile
  const locationsBtn = document.querySelector('[data-btn-locations]');
  const locationsIcon = document.querySelector('[data-locations-icon]');
  const locationLinks = document.querySelectorAll('.location-link');
  
  if (locationsBtn) {
    locationsBtn.addEventListener('click', function() {
      locationLinks.forEach(link => {
        link.classList.toggle('hidden');
      });
      if (locationsIcon) {
        locationsIcon.style.transform = locationsIcon.style.transform === 'rotate(180deg)' ? 'rotate(0deg)' : 'rotate(180deg)';
      }
    });
  }
  
  // Services dropdown for desktop
  const servicesDropdown = document.querySelector('.services-dropdown');
  const servicesDropdownBtn = servicesDropdown ? servicesDropdown.querySelector('button') : null;
  
  if (servicesDropdownBtn) {
    servicesDropdownBtn.addEventListener('mouseenter', function() {
      const menu = servicesDropdown.querySelector('.services-dropdown-menu');
      if (menu) {
        menu.classList.remove('hidden');
      }
    });
    
    servicesDropdownBtn.addEventListener('mouseleave', function() {
      const menu = servicesDropdown.querySelector('.services-dropdown-menu');
      if (menu) {
        menu.classList.add('hidden');
      }
    });
  }
  
  // Roof types dropdown for desktop
  const roofTypeDropdown = document.querySelector('.btn-roof-type');
  const roofTypeDropdownBtn = roofTypeDropdown ? roofTypeDropdown.querySelector('button') : null;
  
  if (roofTypeDropdownBtn) {
    roofTypeDropdownBtn.addEventListener('mouseenter', function() {
      const menu = roofTypeDropdown.querySelector('.roof-type-menu');
      if (menu) {
        menu.classList.remove('hidden');
      }
    });
    
    roofTypeDropdownBtn.addEventListener('mouseleave', function() {
      const menu = roofTypeDropdown.querySelector('.roof-type-menu');
      if (menu) {
        menu.classList.add('hidden');
      }
    });
  }
});

// Form validation and submission
function initFormHandlers() {
  const forms = document.querySelectorAll('form[name="hero-form"], form[name="contact-form"]');
  
  forms.forEach(form => {
    const phoneInput = form.querySelector('.phone-input');
    
    if (phoneInput) {
      phoneInput.addEventListener('input', function() {
        formatPhoneNumber(this);
      });
    }
  });
}

function formatPhoneNumber(input) {
  let value = input.value.replace(/\D/g, '');
  
  if (value.length >= 3) {
    value = '(' + value.substring(0, 3) + ') ' + value.substring(3);
  }
  
  if (value.length >= 10) {
    value = value.substring(0, 9) + '-' + value.substring(9, 13);
  }
  
  input.value = value;
}

// Scroll animations
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('[data-aos]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  animatedElements.forEach(el => {
    observer.observe(el);
  });
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Initialize form handlers
  initFormHandlers();
  
  // Initialize scroll animations
  initScrollAnimations();
  
  // Set current year in footer
  const yearElements = document.querySelectorAll('[data-year]');
  yearElements.forEach(el => {
    el.textContent = new Date().getFullYear();
  });
});

// Set form parameters from URL
function setFormParams() {
  const urlParams = new URLSearchParams(window.location.search);
  
  document.querySelectorAll('input[name="gclid"]').forEach(input => {
    input.value = urlParams.get('gclid') || '';
  });
  
  document.querySelectorAll('input[name="utm_source"]').forEach(input => {
    input.value = urlParams.get('utm_source') || '';
  });
  
  document.querySelectorAll('input[name="utm_medium"]').forEach(input => {
    input.value = urlParams.get('utm_medium') || '';
  });
  
  document.querySelectorAll('input[name="utm_campaign"]').forEach(input => {
    input.value = urlParams.get('utm_campaign') || '';
  });
  
  document.querySelectorAll('input[name="pageUrl"]').forEach(input => {
    input.value = window.location.href;
  });
  
  document.querySelectorAll('input[name="referrer"]').forEach(input => {
    input.value = document.referrer;
  });
  
  document.querySelectorAll('input[name="initialReferrer"]').forEach(input => {
    if (!input.value) {
      input.value = sessionStorage.getItem('initialReferrer') || document.referrer;
    }
  });
  
  document.querySelectorAll('input[name="initialUrl"]').forEach(input => {
    if (!input.value) {
      input.value = sessionStorage.getItem('initialUrl') || window.location.href;
    }
  });
  
  // Store initial values in session storage
  sessionStorage.setItem('initialReferrer', document.referrer);
  sessionStorage.setItem('initialUrl', window.location.href);
}
