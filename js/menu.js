const tabs = document.querySelectorAll('.menu-tab');
const panels = document.querySelectorAll('.menu-panel');

function activateTab(target) {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.target === target));
  panels.forEach(p => p.classList.toggle('active', p.id === target));
}

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    activateTab(tab.dataset.target);
    tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    window.scrollTo({ top: document.querySelector('.menu-title').offsetTop - 100, behavior: 'smooth' });
  });
});

if (location.hash) {
  const target = location.hash.slice(1);
  if (document.getElementById(target)) activateTab(target);
}
