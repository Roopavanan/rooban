import './styles/main.css';
import { initAnalytics } from './analytics.js';
import { contact } from './content.js';

const root = document.documentElement;

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

function useFlatPage(reason) {
  if (reason) console.info('[RVN] Showing the HTML version:', reason);
  root.classList.remove('is-3d', 'is-ready', 'is-entered');
  root.classList.add('is-flat');
}

initAnalytics();

if (import.meta.env.DEV && /X/.test(contact.whatsapp)) {
  console.warn('[RVN] Set your WhatsApp number in src/content.js → contact.whatsapp');
}

if (root.classList.contains('is-3d')) {
  if (!hasWebGL()) {
    useFlatPage('WebGL not available');
  } else {
    const boot = (opts) =>
      import('./app.js')
        .then((m) => m.start(opts))
        .catch((err) => {
          console.error(err);
          useFlatPage('3D failed to start');
        });
    // Phones: keep the first load light (Lighthouse/TBT). The 3D studio
    // starts when the visitor taps "Enter the studio", with real progress.
    const phone = matchMedia('(max-width: 820px), (pointer: coarse) and (max-width: 1100px)').matches;
    if (phone) {
      root.classList.add('is-phone'); // shows a still of the street until the 3D boots
      const btn = document.getElementById('enter');
      btn.disabled = false;
      btn.querySelector('.enter__label').textContent = 'Enter the studio';
      document.getElementById('load-status').textContent = '';
      btn.addEventListener('click', () => boot({ autoEnter: true }), { once: true });
    } else {
      boot({ autoEnter: false });
    }
  }
}
