/**
 * Glass info panel (desktop: right side, mobile: bottom sheet).
 * All content is real HTML pre-rendered from content.js.
 */
import { projects } from '../content.js';
import { track } from '../analytics.js';

export function createPanel({ onProjectChange }) {
  const panel = document.getElementById('panel');
  const scroller = document.getElementById('panel-scroll');
  const sections = [...panel.querySelectorAll('[data-section]')];
  let current = null;

  sections.forEach((s) => (s.hidden = true));

  /* ---- websites pager ---- */
  const web = panel.querySelector('#websites');
  const cards = [...web.querySelectorAll('[data-project]')];
  const idxEl = web.querySelector('[data-project-index]');
  let project = 0;
  function setProject(i) {
    project = (i + projects.length) % projects.length;
    cards.forEach((c, k) => c.classList.toggle('is-active', k === project));
    idxEl.textContent = project + 1;
    onProjectChange(project);
    track('project_view', { project: projects[project].slug });
  }
  web.querySelector('[data-project-prev]').addEventListener('click', () => setProject(project - 1));
  web.querySelector('[data-project-next]').addEventListener('click', () => setProject(project + 1));

  /* ---- reels: play mp4 inline, lite YouTube embed on click ---- */
  panel.querySelectorAll('.reel__play').forEach((b) =>
    b.addEventListener('click', () => {
      const v = b.previousElementSibling;
      v.controls = true;
      v.muted = false;
      v.play();
      b.remove();
    }),
  );
  panel.querySelectorAll('[data-yt]').forEach((b) =>
    b.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0`;
      f.title = b.getAttribute('aria-label');
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.allowFullscreen = true;
      b.replaceWith(f);
    }),
  );

  /* ---- Instagram reels: play in a pop-up with Instagram's own embed ---- */
  let igDialog = null;
  function openReel(id, href) {
    if (!igDialog) {
      igDialog = document.createElement('dialog');
      igDialog.className = 'ig-modal';
      igDialog.innerHTML = `<button class="ig-modal__close" type="button" aria-label="Close reel">&times;</button>
        <iframe title="Instagram reel" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowfullscreen></iframe>
        <a class="ig-modal__open" target="_blank" rel="noopener">Open on Instagram &#8599;</a>`;
      document.body.appendChild(igDialog);
      const close = () => igDialog.close();
      igDialog.querySelector('.ig-modal__close').addEventListener('click', close);
      igDialog.addEventListener('click', (e) => e.target === igDialog && close()); // backdrop
      igDialog.addEventListener('close', () => igDialog.querySelector('iframe').removeAttribute('src')); // stop playback
      igDialog.addEventListener('keydown', (e) => e.key === 'Escape' && e.stopPropagation());
    }
    igDialog.querySelector('iframe').src = `https://www.instagram.com/reel/${encodeURIComponent(id)}/embed/`;
    igDialog.querySelector('.ig-modal__open').href = href;
    igDialog.showModal();
  }
  panel.querySelectorAll('[data-ig]').forEach((a) =>
    a.addEventListener('click', (e) => {
      if (!a.dataset.ig || typeof HTMLDialogElement !== 'function') return; // plain link fallback
      e.preventDefault();
      openReel(a.dataset.ig, a.href);
    }),
  );

  function pauseVideos() {
    panel.querySelectorAll('video').forEach((v) => v.pause());
  }

  return {
    el: panel,
    get project() {
      return project;
    },
    setProject,
    open(id, { focus = true } = {}) {
      pauseVideos();
      sections.forEach((s) => (s.hidden = s.dataset.section !== id));
      current = id;
      scroller.scrollTop = 0;
      panel.classList.add('is-open');
      document.documentElement.classList.add('panel-open');
      panel.setAttribute('aria-label', `${id} details`);
      if (focus) {
        const h = panel.querySelector(`#${id}-title`);
        requestAnimationFrame(() => h?.focus({ preventScroll: true }));
      }
    },
    close() {
      pauseVideos();
      panel.classList.remove('is-open');
      document.documentElement.classList.remove('panel-open');
      current = null;
    },
    get current() {
      return current;
    },
    /** pixel size of the panel, used to offset the 3D view */
    size() {
      const r = panel.getBoundingClientRect();
      return { w: r.width, h: r.height };
    },
  };
}
