/**
 * Leads2Cap — Site Configuration, Booking Modal & Contact Form
 */
const Leads2Cap_CONFIG = {
  BOOKING_URL: 'https://cal.com/vigneshsystems/15min'
};

function getOrCreateBookingDialog() {
  let dialog = document.getElementById('booking-dialog');
  if (dialog) return dialog;

  dialog = document.createElement('dialog');
  dialog.id = 'booking-dialog';
  dialog.className = 'booking-dialog';
  dialog.setAttribute('aria-labelledby', 'booking-dialog-title');

  dialog.innerHTML = `
    <div class="booking-dialog-header">
      <div>
        <strong id="booking-dialog-title">Book a Demo</strong>
        <a href="${Leads2Cap_CONFIG.BOOKING_URL}" target="_blank" rel="noopener noreferrer" class="booking-external-link">Open in new tab</a>
      </div>
      <button type="button" class="booking-dialog-close" aria-label="Close booking dialog">&times;</button>
    </div>
    <div class="booking-dialog-body">
      <iframe src="${Leads2Cap_CONFIG.BOOKING_URL}?embed=true" title="Schedule a Leads2Cap Demo on Cal.com" loading="lazy"></iframe>
    </div>
  `;

  document.body.appendChild(dialog);

  const closeBtn = dialog.querySelector('.booking-dialog-close');
  closeBtn.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  return dialog;
}

document.addEventListener('DOMContentLoaded', () => {
  const bookingLinks = document.querySelectorAll('[data-booking-cta]');
  bookingLinks.forEach((link) => {
    link.setAttribute('href', Leads2Cap_CONFIG.BOOKING_URL);
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const dialog = getOrCreateBookingDialog();
      dialog.showModal();
    });
  });

  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby82M97eE89p_zeXlE-8CbwpP7ELu0vOTEkKG9-z6imrqAGqdZfT526pL7Hd2beDH3R/exec';

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('contact-form-status');
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      formStatus.hidden = true;

      const formData = new FormData(contactForm);
      const payload = {
        name: formData.get('name') || '',
        email: formData.get('email') || '',
        phone: formData.get('phone') || '',
        company: formData.get('company') || '',
        industry: formData.get('industry') || '',
        message: formData.get('message') || ''
      };

      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        formStatus.textContent = "Thank you! Your message has been sent. We'll get back to you soon.";
        formStatus.hidden = false;
        contactForm.reset();
      } catch (error) {
        formStatus.textContent = 'Something went wrong. Please try again or use the Book a Demo button below.';
        formStatus.hidden = false;
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
});


// Single-open FAQ accordion
document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });
});


// Missed Call Revenue Calculator
document.addEventListener('DOMContentLoaded', () => {
  const industryInput = document.getElementById('calc-industry');
  const callsInput = document.getElementById('calc-calls');
  const realInput = document.getElementById('calc-real');
  const closeInput = document.getElementById('calc-close');
  const valueInput = document.getElementById('calc-value');
  const recoveryInput = document.getElementById('calc-recovery');
  const setupInput = document.getElementById('calc-setup');

  if (!callsInput || !realInput || !closeInput || !valueInput) return;

  const industryPresets = {
    'Home Services': { calls: 14, value: 520, real: 70, close: 40 },
    'Clinics & Healthcare': { calls: 18, value: 380, real: 65, close: 45 },
    'Legal & Consulting': { calls: 6, value: 2400, real: 45, close: 25 },
    'Real Estate': { calls: 10, value: 3200, real: 40, close: 20 },
    'B2B Agencies': { calls: 7, value: 1800, real: 50, close: 30 },
    'Automotive & Repair': { calls: 16, value: 420, real: 75, close: 45 },
    'Other': { calls: 8, value: 450, real: 60, close: 30 },
  };

  if (industryInput) {
    industryInput.addEventListener('change', () => {
      const preset = industryPresets[industryInput.value];
      if (preset) {
        callsInput.value = preset.calls;
        valueInput.value = preset.value;
        realInput.value = preset.real;
        closeInput.value = preset.close;
        updateCalc();
      }
    });
  }

  const updateCalc = () => {
    const calls = Math.max(0, Number(callsInput.value) || 0);
    const realPct = Number(realInput.value);
    const closePct = Number(closeInput.value);
    const jobValue = Math.max(0, Number(valueInput.value) || 0);
    const recoveryPct = recoveryInput ? Number(recoveryInput.value) : 60;
    const setupFee = setupInput ? Math.max(0, Number(setupInput.value) || 0) : 0;

    document.getElementById('calc-real-val').textContent = `${realPct}%`;
    document.getElementById('calc-close-val').textContent = `${closePct}%`;
    const recValEl = document.getElementById('calc-recovery-val');
    if (recValEl) recValEl.textContent = `${recoveryPct}%`;

    const setRangeFill = (el) => {
      if (!el) return;
      const min = Number(el.min) || 0;
      const max = Number(el.max) || 100;
      const pct = ((Number(el.value) - min) / (max - min)) * 100;
      el.style.background = `linear-gradient(to right, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.85) ${pct}%, var(--border-default) ${pct}%, var(--border-default) 100%)`;
    };
    setRangeFill(realInput);
    setRangeFill(closeInput);
    setRangeFill(recoveryInput);

    const lostJobs = calls * 4.3 * (realPct / 100) * (closePct / 100);
    const monthlyLost = Math.round(lostJobs * jobValue);
    const annualLost = monthlyLost * 12;
    const projectedRecovered = Math.round(monthlyLost * (recoveryPct / 100));
    const recurringNet = projectedRecovered - 759;
    const firstYearResult = (projectedRecovered * 12) - (759 * 12 + 1500);

    document.getElementById('calc-monthly-loss').textContent = `$${monthlyLost.toLocaleString()}`;
    document.getElementById('calc-annual-loss').textContent = `$${annualLost.toLocaleString()}`;
    const lostJobsEl = document.getElementById('calc-lost-jobs');
    if (lostJobsEl) lostJobsEl.textContent = `${lostJobs.toFixed(1)} lost jobs`;

    const recEl = document.getElementById('calc-recovered');
    if (recEl) recEl.textContent = `$${projectedRecovered.toLocaleString()}/mo`;

    const netRoiEl = document.getElementById('calc-net-roi');
    if (netRoiEl) {
      netRoiEl.textContent = `${recurringNet >= 0 ? '+' : '-'}$${Math.abs(recurringNet).toLocaleString()}/mo`;
    }
    const firstYearEl = document.getElementById('calc-first-year');
    if (firstYearEl) {
      firstYearEl.textContent = `${firstYearResult >= 0 ? '' : '-'}$${Math.abs(firstYearResult).toLocaleString()}`;
    }
  };

  [callsInput, realInput, closeInput, valueInput, recoveryInput, setupInput].filter(Boolean).forEach((el) => {
    el.addEventListener('input', updateCalc);
  });
  updateCalc();
});


// Header Features Dropdown
document.addEventListener('DOMContentLoaded', () => {
  const dropdowns = document.querySelectorAll('[data-dropdown]');
  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector('[data-dropdown-trigger]');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dd.getAttribute('data-open') === 'true';
      dropdowns.forEach((other) => other.setAttribute('data-open', 'false'));
      dd.setAttribute('data-open', isOpen ? 'false' : 'true');
      trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    });
  });

  document.addEventListener('click', () => {
    dropdowns.forEach((dd) => {
      dd.setAttribute('data-open', 'false');
      const trigger = dd.querySelector('[data-dropdown-trigger]');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach((dd) => {
        dd.setAttribute('data-open', 'false');
        const trigger = dd.querySelector('[data-dropdown-trigger]');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    }
  });
});


// Pricing Monthly / Annual Toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtns = document.querySelectorAll('[data-billing-toggle]');
  const priceEls = document.querySelectorAll('[data-monthly][data-annual]');
  if (!toggleBtns.length || !priceEls.length) return;

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-billing-toggle');
      toggleBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      priceEls.forEach((el) => {
        el.textContent = el.getAttribute(`data-${mode}`);
      });
    });
  });
});


// Legal TOC Scrollspy Highlight
document.addEventListener('DOMContentLoaded', () => {
  const tocLinks = document.querySelectorAll('.legal-toc a');
  if (!tocLinks.length) return;

  const sections = Array.from(tocLinks)
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const setActive = (id) => {
    tocLinks.forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
  setActive(sections[0].id);
});
