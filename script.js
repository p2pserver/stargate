// Stargate crowdfunding concept interactions
(() => {
  const searchInput = document.getElementById('campaignSearch');
  const searchForm = document.getElementById('searchForm');
  const campaignCards = [...document.querySelectorAll('.campaign-card')];
  const filterButtons = [...document.querySelectorAll('.filter-chip')];
  const emptyState = document.getElementById('emptyState');
  const featuredGrid = document.getElementById('featuredGrid');
  const dots = [...document.querySelectorAll('.dot')];
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const dialog = document.getElementById('launchDialog');
  const projectForm = document.getElementById('projectForm');
  const formMessage = document.getElementById('formMessage');

  let activeFilter = 'all';
  let activeSlide = 0;

  function filterCampaigns() {
    const term = searchInput.value.trim().toLowerCase();
    let visible = 0;
    campaignCards.forEach(card => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const haystack = `${card.dataset.search} ${card.innerText}`.toLowerCase();
      const searchMatch = !term || haystack.includes(term);
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible++;
    });
    emptyState.hidden = visible !== 0;
  }

  searchForm.addEventListener('submit', event => {
    event.preventDefault();
    filterCampaigns();
    document.getElementById('trending').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  searchInput.addEventListener('input', filterCampaigns);

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(item => item.classList.remove('selected'));
      button.classList.add('selected');
      activeFilter = button.dataset.filter;
      filterCampaigns();
    });
  });

  function setSlide(index) {
    activeSlide = (index + dots.length) % dots.length;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeSlide));
    // Desktop shows all three featured cards; on mobile, shift the horizontal track.
    if (window.matchMedia('(max-width: 700px)').matches) {
      const firstCard = featuredGrid.querySelector('.featured-card');
      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = 12;
      featuredGrid.style.transform = `translateX(-${activeSlide * (cardWidth + gap)}px)`;
    } else {
      featuredGrid.style.transform = '';
    }
  }
  document.getElementById('prevSlide').addEventListener('click', () => setSlide(activeSlide - 1));
  document.getElementById('nextSlide').addEventListener('click', () => setSlide(activeSlide + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => setSlide(i)));
  window.addEventListener('resize', () => setSlide(activeSlide));

  document.querySelectorAll('.save-btn').forEach(button => {
    button.addEventListener('click', () => {
      const saved = button.classList.toggle('saved');
      button.textContent = saved ? '♥' : '♡';
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', saved ? 'Remove saved campaign' : 'Save campaign');
    });
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  function openLaunchDialog() {
    formMessage.textContent = '';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  document.getElementById('launchTop').addEventListener('click', openLaunchDialog);
  document.getElementById('launchBottom').addEventListener('click', openLaunchDialog);

  projectForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('projectName').value.trim();
    const category = document.getElementById('projectCategory').value;
    if (!name || !category) return;
    formMessage.textContent = `Great start! “${name}” is ready for the next setup step.`;
    projectForm.reset();
  });

  setSlide(0);
})();
