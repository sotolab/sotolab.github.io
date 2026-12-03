const labNav = document.querySelector('.lab-nav');
if (labNav) {
  const closeMenu = event => {
    const open = labNav.querySelector('details[open]');
    if (open && !open.contains(event.target)) open.open = false;
  };
  document.addEventListener('click', closeMenu);
  document.addEventListener('focusin', closeMenu);
  labNav.addEventListener('keydown', event => {
    const open = labNav.querySelector('details[open]');
    if (open && event.key === 'Escape') {
      open.open = false;
      open.querySelector('summary').focus();
    }
  });
}
