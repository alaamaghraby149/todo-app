const menu = document.getElementById('mobileMenu');
const overlay = document.getElementById('menuOverlay');

function openMenu() {
  menu.classList.remove('-translate-x-full', 'rtl:translate-x-full');
  overlay.classList.remove('opacity-0', 'pointer-events-none');
}

function closeMenu() {
  menu.classList.add('-translate-x-full', 'rtl:translate-x-full');
  overlay.classList.add('opacity-0', 'pointer-events-none');
}

const checkboxes = document.querySelectorAll('[data-checkbox]')

checkboxes.forEach(checkbox => {
  checkbox.addEventListener('change', (event) => {
  event.preventDefault()
  event.target.form.submit()
});
})
