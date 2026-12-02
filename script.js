// Jayam Packaging — small progressive enhancements
(() => {
  const EMAIL = 'jayampackagingcbe@gmail.com';
  const WHATSAPP = '919047091546';

  // Sticky header border on scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const links = document.getElementById('nav-links');
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

  // Enquiry form → WhatsApp or email, pre-filled
  const form = document.getElementById('quote-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const name = (d.get('name') || '').trim();
    const phone = (d.get('phone') || '').trim();
    if (!name || !phone) {
      status.textContent = 'Please add your name and phone number so we can reach you.';
      (!name ? form.elements.name : form.elements.phone).focus();
      return;
    }
    const lines = [
      `Name: ${name}`,
      `Company: ${d.get('company') || '-'}`,
      `Phone: ${phone}`,
      `City: ${d.get('city') || '-'}`,
      `Machine: ${d.get('machine')}`,
      `Details: ${d.get('message') || '-'}`,
    ].join('\n');
    if (e.submitter && e.submitter.value === 'whatsapp') {
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Machine enquiry\n' + lines)}`, '_blank', 'noopener');
      status.textContent = 'Opening WhatsApp…';
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Machine enquiry: ' + d.get('machine'))}&body=${encodeURIComponent(lines)}`;
      status.textContent = 'Opening your email app… If nothing happens, call +91 90470 91546.';
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
