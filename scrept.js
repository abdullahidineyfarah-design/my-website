const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

const form = document.getElementById('quote');
document.querySelectorAll('[data-service]').forEach(button => {
  button.addEventListener('click', () => {
    form.elements.service.value = button.dataset.service;
    document.getElementById('contact').scrollIntoView();
    form.querySelector('input').focus({ preventScroll: true });
  });
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const message = `Hello Ibrahim Shop, my name is ${data.get('name')} (${data.get('phone')}). `
    + `I am asking about ${data.get('service')}: ${data.get('details')}`;
  window.open(`https://wa.me/254708319109?text=${encodeURIComponent(message)}`, '_blank');
  document.getElementById('status').textContent =
    'Press send in WhatsApp to finish your enquiry.';
});