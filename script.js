// A tela só é criada com JavaScript ativo e sempre tem um tempo limite.
const loadingScreen = document.createElement('div');
loadingScreen.className = 'loading-screen';
loadingScreen.setAttribute('role', 'status');
loadingScreen.setAttribute('aria-live', 'polite');
loadingScreen.innerHTML = '<img src="assets/logo.png" alt=""><span class="loading-name">ACADEMIA <strong>TAUROS</strong> FITNESS</span><span class="loading-track" aria-hidden="true"><span></span></span><span class="loading-label">Preparando sua experiência...</span>';
document.body.prepend(loadingScreen);
const loadingStarted = Date.now();
let loadingDismissed = false;
function dismissLoading() {
  if (loadingDismissed) return;
  loadingDismissed = true;
  loadingScreen.classList.add('is-finished');
  window.setTimeout(() => loadingScreen.remove(), 500);
}
function finishLoading() {
  window.setTimeout(dismissLoading, Math.max(0, 1100 - (Date.now() - loadingStarted)));
}
if (document.readyState === 'complete') finishLoading();
else window.addEventListener('load', finishLoading, { once: true });
window.setTimeout(dismissLoading, 4000);

const button = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
button.addEventListener('click', () => {
  const isOpen = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!isOpen));
  button.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  menu.classList.toggle('open', !isOpen);
});
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menu.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Abrir menu');
  }
});

// Revele os textos ao entrarem na tela e repita o efeito ao voltar a rolar.
// Sem JavaScript, o conteúdo permanece visível normalmente.
const textElements = document.querySelectorAll([
  'main h1', 'main h2', 'main h3', 'main p',
  'main .section-tag', 'main .eyebrow', 'main .reel-label',
  'main .plan-number', 'main figcaption', 'main .cta-side',
  'footer p', 'footer small', 'footer .footer-bottom'
].join(','));

// O conteúdo só recebe o estado inicial quando há JavaScript; sem ele,
// todos os textos continuam visíveis normalmente.
textElements.forEach((element) => element.classList.add('text-pending'));
function updateReveal(element, visible) {
  element.classList.toggle('text-pending', !visible);
  element.classList.toggle('text-enter', visible);
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      updateReveal(entry.target, entry.isIntersecting);
    });
  }, { threshold: 0 });
  textElements.forEach((element) => observer.observe(element));
} else {
  // Alternativa para navegadores antigos sem IntersectionObserver.
  let scheduled = false;
  function updateVisibleText() {
    const height = window.innerHeight || document.documentElement.clientHeight;
    textElements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const visible = rect.height > 0 && rect.top < height && rect.bottom > 0;
      updateReveal(element, visible);
    });
    scheduled = false;
  }
  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateVisibleText);
    }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  document.addEventListener('toggle', scheduleUpdate, true);
  scheduleUpdate();
}
