/**
 * Leads2Cap â€” Site Configuration, Booking Modal & Contact Form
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
