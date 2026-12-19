/**
 * SR Auto Transport Corp — Honest Client-Side Contact Inquiry Module
 * Validates fields in real time and opens a pre-filled mailto: draft or copies inquiry text.
 * Does NOT simulate backend submission.
 */

const RECIPIENT_EMAIL = 'srautotransport1@yahoo.com';

export function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const copyBtn = document.getElementById('copyInquiryBtn');

  if (!form || !feedback) return;

  const fields = {
    fullName: document.getElementById('fullName'),
    companyName: document.getElementById('companyName'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    inquiryType: document.getElementById('inquiryType'),
    message: document.getElementById('message'),
  };

  const errorNodes = {
    fullName: document.getElementById('fullNameError'),
    email: document.getElementById('emailError'),
    phone: document.getElementById('phoneError'),
    inquiryType: document.getElementById('inquiryTypeError'),
    message: document.getElementById('messageError'),
  };

  const showFeedback = (text, isError = false) => {
    feedback.hidden = false;
    feedback.textContent = text;
    feedback.classList.toggle('is-error', isError);
  };

  const setFieldError = (key, message) => {
    const input = fields[key];
    const errNode = errorNodes[key];
    if (!input || !errNode) return;
    errNode.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  };

  const validateField = (key) => {
    const input = fields[key];
    if (!input) return true;
    const value = input.value.trim();

    if (key === 'fullName') {
      if (value.length < 2) {
        setFieldError(key, 'Please enter your full name.');
        return false;
      }
      setFieldError(key, '');
      return true;
    }

    if (key === 'email') {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        setFieldError(key, 'Please enter a valid email address.');
        return false;
      }
      setFieldError(key, '');
      return true;
    }

    if (key === 'phone') {
      if (value !== '' && !/^[0-9+().\-\s]{7,}$/.test(value)) {
        setFieldError(key, 'Please enter a valid phone number or leave blank.');
        return false;
      }
      setFieldError(key, '');
      return true;
    }

    if (key === 'inquiryType') {
      if (!value) {
        setFieldError(key, 'Please select an inquiry topic.');
        return false;
      }
      setFieldError(key, '');
      return true;
    }

    if (key === 'message') {
      if (value.length < 12) {
        setFieldError(key, 'Please enter at least 12 characters about your inquiry.');
        return false;
      }
      setFieldError(key, '');
      return true;
    }

    return true;
  };

  const validateAll = () => {
    const keysToValidate = ['fullName', 'email', 'phone', 'inquiryType', 'message'];
    let firstInvalid = null;
    let allValid = true;

    keysToValidate.forEach((key) => {
      const ok = validateField(key);
      if (!ok) {
        allValid = false;
        if (!firstInvalid && fields[key]) {
          firstInvalid = fields[key];
        }
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return allValid;
  };

  const buildInquiryText = () => {
    const name = fields.fullName?.value.trim() || '';
    const company = fields.companyName?.value.trim() || 'Not specified';
    const email = fields.email?.value.trim() || '';
    const phone = fields.phone?.value.trim() || 'Not specified';
    const topic = fields.inquiryType?.value.trim() || '';
    const bodyMessage = fields.message?.value.trim() || '';

    const subject = `SR Auto Transport Inquiry — ${topic}`;
    const body = [
      'Hello Steven K Robelia,',
      '',
      `Inquiry Type: ${topic}`,
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      '',
      'Message:',
      bodyMessage,
    ].join('\n');

    return { subject, body };
  };

  // Real-time blur / input clearing validation
  ['fullName', 'email', 'phone', 'inquiryType', 'message'].forEach((key) => {
    const input = fields[key];
    if (!input) return;
    input.addEventListener('blur', () => validateField(key));
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateAll()) {
      showFeedback('Please review the highlighted fields before opening your email draft.', true);
      return;
    }

    const { subject, body } = buildInquiryText();
    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Open user's default mail client directly — honest client-side handoff
    window.location.href = mailtoHref;
    showFeedback(
      `Your email draft addressed to ${RECIPIENT_EMAIL} is ready. If your mail app did not open automatically, click "Copy Inquiry" or call (731) 733-3446.`
    );
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!validateAll()) {
        showFeedback('Please complete the required fields before copying your inquiry.', true);
        return;
      }

      const { subject, body } = buildInquiryText();
      const formatted = `To: ${RECIPIENT_EMAIL}\nSubject: ${subject}\n\n${body}`;

      try {
        await navigator.clipboard.writeText(formatted);
        showFeedback('Inquiry summary copied to your clipboard. Paste it into your email client addressed to srautotransport1@yahoo.com.');
      } catch {
        showFeedback(`Clipboard access is blocked by your browser. Please email ${RECIPIENT_EMAIL} directly or call (731) 733-3446.`, true);
      }
    });
  }
}
