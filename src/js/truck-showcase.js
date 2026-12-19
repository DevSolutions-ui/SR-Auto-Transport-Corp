/**
 * SR Auto Transport Corp — 2021 International LT625 LT Equipment View Switcher
 * Pure Vanilla ES6+ accessible tab controller.
 */

export function initTruckShowcase() {
  const tabs = Array.from(document.querySelectorAll('[data-truck-view]'));
  const panels = Array.from(document.querySelectorAll('[data-truck-panel]'));

  if (tabs.length === 0 || panels.length === 0) return;

  const activateTab = (targetView) => {
    tabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-truck-view') === targetView;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.classList.toggle('is-active', isSelected);
      tab.tabIndex = isSelected ? 0 : -1;
    });

    panels.forEach((panel) => {
      const matches = panel.getAttribute('data-truck-panel') === targetView;
      panel.hidden = !matches;
      panel.classList.toggle('is-active', matches);
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      const view = tab.getAttribute('data-truck-view');
      if (view) activateTab(view);
    });

    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextIndex = (index + direction + tabs.length) % tabs.length;
      const nextTab = tabs[nextIndex];
      const nextView = nextTab.getAttribute('data-truck-view');
      if (nextView) {
        activateTab(nextView);
        nextTab.focus();
      }
    });
  });
}
