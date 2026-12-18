const closeDropdowns = (except) => {
  document.querySelectorAll('details[data-dropdown][open]').forEach((dropdown) => {
    if (dropdown !== except) dropdown.removeAttribute('open');
  });
};

document.addEventListener('click', (event) => {
  closeDropdowns(event.target.closest('details[data-dropdown]'));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeDropdowns();
});