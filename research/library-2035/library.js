'use strict';

const toggleDemo = document.getElementById('toggle-demo');
const demoPanel = document.getElementById('demo-panel');
const demoFrame = document.getElementById('reading-demo');

toggleDemo.hidden = false;
toggleDemo.addEventListener('click', () => {
  const opening = demoPanel.hidden;
  demoPanel.hidden = !opening;
  toggleDemo.setAttribute('aria-expanded', String(opening));
  toggleDemo.textContent = opening ? 'Hide the 3D demo' : 'Explore in 3D';

  if (opening && !demoFrame.hasAttribute('src')) {
    demoFrame.src = demoFrame.dataset.source;
  }
  if (!opening) {
    const playButton = demoFrame.contentDocument?.getElementById('play');
    if (playButton?.textContent === 'Pause') playButton.click();
  }
});

let demoResize;
demoFrame.addEventListener('load', () => {
  demoResize?.disconnect();
  const body = demoFrame.contentDocument?.body;
  if (!body || !window.ResizeObserver) return;
  demoResize = new ResizeObserver(() => {
    if (!demoPanel.hidden) demoFrame.style.height = Math.ceil(body.getBoundingClientRect().height + 2) + 'px';
  });
  demoResize.observe(body);
});

const worlds = {
  home: {
    name: 'The Library at Home',
    description: 'Open the two models at an ordinary kitchen table. A library-held copy gives you a way back when your device changes.',
    alt: 'A reader opens two small AR cutaways above a book at a kitchen table.',
    page: 71
  },
  shared: {
    name: 'The Shared Reading Room',
    description: 'Lean in from different sides of the same tabletop display. The library can run the work again on its own equipment.',
    alt: 'Three readers without headsets compare soil and paving in the same transparent tabletop display.',
    page: 77
  },
  subscription: {
    name: 'The Subscription Library',
    description: 'Turn the yards in a home visor. Your access travels with the account, and the license governs when you can reopen the scene.',
    alt: 'A reader wearing a visor compares both yards at home with the printed book open nearby.',
    page: 83
  },
  hall: {
    name: 'The Immersive Hall',
    description: 'Walk between two life-size sections on a tracked floor. When the installation leaves, the book can still circulate.',
    alt: 'Two readers walk beside life-size sections of soil and paving in a library hall.',
    page: 89
  }
};

const worldButtons = [...document.querySelectorAll('[data-world]')];
const worldName = document.getElementById('world-name');
const worldDescription = document.getElementById('world-description');
const worldImage = document.getElementById('world-image');
const worldReportLink = document.getElementById('world-report-link');

function showWorldImage() {
  if (worldImage.currentSrc === worldImage.src && worldImage.naturalWidth) {
    worldImage.style.visibility = '';
  }
}
worldImage.addEventListener('load', showWorldImage);
worldImage.addEventListener('error', () => { worldImage.style.visibility = ''; });

for (const button of worldButtons) {
  button.disabled = false;
  button.addEventListener('click', () => {
    const id = button.dataset.world;
    const world = worlds[id];
    for (const choice of worldButtons) choice.setAttribute('aria-pressed', String(choice === button));
    worldName.textContent = world.name;
    worldDescription.textContent = world.description;
    const imagePath = 'assets/world-' + id + '.webp';
    worldImage.alt = world.alt;
    if (worldImage.getAttribute('src') !== imagePath) {
      worldImage.style.visibility = 'hidden';
      worldImage.src = imagePath;
      showWorldImage();
    }
    worldReportLink.href = 'assets/library-2035-report.pdf#page=' + world.page;
  });
}
