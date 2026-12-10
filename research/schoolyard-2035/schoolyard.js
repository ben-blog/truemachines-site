(() => {
  const navigation = document.querySelector('.spread-nav');
  const spreads = [...navigation.querySelectorAll('a')].map(link => ({
    link,
    panel: document.getElementById(link.hash.slice(1)),
  }));

  function select(target) {
    for (const { link, panel } of spreads) {
      panel.hidden = panel !== target;
      if (panel === target) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function currentSpread() {
    return spreads.find(({ link }) => link.hash === location.hash)?.panel;
  }

  select(currentSpread() ?? spreads[0].panel);

  for (const { link, panel } of spreads) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(panel);
      history.replaceState(history.state, '', link.hash);
    });
  }

  window.addEventListener('hashchange', () => {
    const target = currentSpread();
    if (target) select(target);
  });
})();
