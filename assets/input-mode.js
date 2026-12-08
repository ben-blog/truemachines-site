(() => {
  const root = document.documentElement;
  root.classList.add('tm-pointer');
  document.addEventListener('pointerdown', () => root.classList.add('tm-pointer'), true);
  document.addEventListener('keydown', ({ key }) => {
    if (key === 'Tab' || key.startsWith('Arrow')) root.classList.remove('tm-pointer');
  }, true);
})();
