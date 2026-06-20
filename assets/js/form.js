/**
 * FlowSphere AI - Contact Form Validation & Toast Controller
 * Validates fields in real-time and coordinates toast status banners.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const form = document.getElementById('consultation-form');
  const toastContainer = document.getElementById('toast-container');

  // Input Field References
  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('name-error'),
      validate: (val) => val.trim().length >= 2 ? '' : 'Name must be at least 2 characters.'
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('email-error'),
      validate: (val) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!val.trim()) return 'Corporate email is required.';
        return regex.test(val) ? '' : 'Please enter a valid business email address.';
      }
    },
    phone: {
      input: document.getElementById('contact-phone'),
      error: document.getElementById('phone-error'),
      validate: (val) => {
        if (!val.trim()) return ''; // Phone is optional
        const regex = /^[+]?[(]?[0-9]{3}[)]?[-s.]?[0-9]{3}[-s.]?[0-9]{4,6}$/im;
        return regex.test(val) ? '' : 'Please enter a valid phone number (e.g. +1 555-123-4567).';
      }
    },
    company: {
      input: document.getElementById('contact-company'),
      error: document.getElementById('company-error'),
      validate: (val) => val.trim().length >= 2 ? '' : 'Company name must be at least 2 characters.'
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('message-error'),
      validate: (val) => val.trim().length >= 10 ? '' : 'Message must be at least 10 characters detailing requirements.'
    }
  };

  /* ==========================================
     1. Field Validation Handlers
     ========================================== */
  const validateField = (fieldKey) => {
    const field = fields[fieldKey];
    const val = field.input.value;
    const errorMsg = field.validate(val);
    const formGroup = field.input.closest('.form-group');

    if (errorMsg) {
      formGroup.classList.add('invalid');
      field.error.textContent = errorMsg;
      field.input.setAttribute('aria-invalid', 'true');
      field.input.setAttribute('aria-describedby', `${fieldKey}-error`);
      return false;
    } else {
      formGroup.classList.remove('invalid');
      field.error.textContent = '';
      field.input.removeAttribute('aria-invalid');
      field.input.removeAttribute('aria-describedby');
      return true;
    }
  };

  // Bind real-time inputs & blur checkers
  Object.keys(fields).forEach(key => {
    const field = fields[key];
    field.input.addEventListener('input', () => {
      // If currently showing invalid state, re-evaluate as user types
      if (field.input.closest('.form-group').classList.contains('invalid')) {
        validateField(key);
      }
    });

    field.input.addEventListener('blur', () => {
      validateField(key);
    });
  });

  /* ==========================================
     2. Form Submit Coordination
     ========================================== */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isFormValid = true;
    let firstInvalidField = null;

    // Run validations across all inputs
    Object.keys(fields).forEach(key => {
      const isValid = validateField(key);
      if (!isValid) {
        isFormValid = false;
        if (!firstInvalidField) {
          firstInvalidField = fields[key].input;
        }
      }
    });

    if (isFormValid) {
      submitFormSimulation();
    } else if (firstInvalidField) {
      // Focus on the first invalid field for accessibility comfort
      firstInvalidField.focus();
    }
  });

  /* ==========================================
     3. Simulated Network Submission & Toast Call
     ========================================== */
  const submitFormSimulation = () => {
    const submitBtn = document.getElementById('btn-submit-form');
    const originalText = submitBtn.innerHTML;

    // Disable button, add spinner/saving state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="spinner-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="animation: spin 1s linear infinite; margin-right: 8px;">
        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.2)"></circle>
        <path d="M12 2a10 10 0 0 1 10 10"></path>
      </svg>
      <span>Scheduling session...</span>
    `;

    // Simulated 1.8s network response
    setTimeout(() => {
      showToast('success', 'Consultation request sent successfully! An AI architect will connect shortly.');
      
      // Reset Form fields
      form.reset();

      // Reset Button state
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 1800);
  };

  /* ==========================================
     4. Toast Notification Creator
     ========================================== */
  const showToast = (type, message) => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    // Success SVG Icon
    toast.innerHTML = `
      <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
      <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Slide in toast
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Auto-remove toast after 4.5 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      toast.addEventListener('transitionend', () => {
        toast.remove();
      });
    }, 4500);
  };
});

// Inline Spinner CSS Keyframes dynamically appended
(function() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    .spinner-icon {
      display: inline-block;
      vertical-align: middle;
    }
  `;
  document.head.appendChild(style);
})();
