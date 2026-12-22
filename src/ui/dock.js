/**
 * Bottom navigation dock + keyboard shortcuts + fullscreen.
 */
export function createDock({ sections, onGo, onPrev, onNext, onBack, onReset }) {
  const dock = document.getElementById('dock');
  const items = [...dock.querySelectorAll('[data-goto]')];
  items.forEach((b) => b.addEventListener('click', () => onGo(b.dataset.goto)));
  dock.querySelector('[data-nav-prev]').addEventListener('click', onPrev);
  dock.querySelector('[data-nav-next]').addEventListener('click', onNext);
  document.querySelectorAll('[data-back]').forEach((b) => b.addEventListener('click', onBack));
  dock.querySelector('[data-reset]').addEventListener('click', onReset);

  const fs = dock.querySelector('[data-fullscreen]');
  if (!document.fullscreenEnabled) fs.hidden = true;
  fs.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  });
  document.addEventListener('fullscreenchange', () => fs.setAttribute('aria-pressed', String(!!document.fullscreenElement)));

  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target.isContentEditable) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPrev();
    } else if (e.key === 'Escape') {
      onBack();
    }
  });

  return {
    show(on) {
      document.documentElement.classList.toggle('has-dock', on);
    },
    setCurrent(id) {
      items.forEach((b) => {
        if (b.dataset.goto === id) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
    },
  };
}
