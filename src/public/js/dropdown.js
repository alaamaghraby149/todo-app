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

function toggleDropdown() {
  const dropdown = document.querySelector('.dropdown');
  const profile = document.querySelector('.profile');

  profile.addEventListener('click', () => {
    dropdown.classList.toggle('open');
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.dropdown') && !event.target.closest('.profile')) {
      dropdown.classList.remove('open');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') dropdown.classList.remove('open');
  });
}

toggleDropdown();


