(() => {
  const profile = window.PROFILE || {};
  document.querySelectorAll('[data-profile-link]').forEach(link => {
    const key = link.dataset.profileLink;
    const value = profile[key];
    if (!value) return;
    if (key === 'email') {
      link.href = 'mailto:' + value;
    } else if (value.startsWith('https://')) {
      link.href = value;
    }
  });
  document.querySelectorAll('[data-email-address]').forEach(element => {
    if (profile.email) element.textContent = profile.email;
  });
  document.querySelectorAll('[data-updated]').forEach(element => {
    element.textContent = profile.lastUpdated || 'December 2, 2026';
  });

  const panels = [...document.querySelectorAll('.tab-panel')];
  const navigationLinks = [...document.querySelectorAll('[data-tab]')];

  function activatePanel() {
    const requestedId = location.hash.slice(1) || 'about';
    const selectedPanel = panels.find(panel => panel.id === requestedId) || panels[0];
    if (!selectedPanel) return;

    panels.forEach(panel => { panel.hidden = panel !== selectedPanel; });
    navigationLinks.forEach(link => {
      const selected = link.dataset.tab === selectedPanel.id;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  if (panels.length) {
    activatePanel();
    window.addEventListener('hashchange', activatePanel);
  }
})();
