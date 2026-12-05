/* Phone visitors get a one-time suggestion to view the portfolio on a laptop or desktop. */
(function () {
  const hint = document.getElementById('desktopHint');
  if (!hint) return;
  const isPhone = window.matchMedia('(max-width: 820px)').matches && window.matchMedia('(pointer: coarse)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem('fkDesktopHintSeen') === '1'; } catch (e) {}
  if (!isPhone || seen) return;

  hint.classList.add('is-open');
  document.body.style.overflow = 'hidden';

  function close() {
    hint.classList.remove('is-open');
    document.body.style.overflow = '';
    try { sessionStorage.setItem('fkDesktopHintSeen', '1'); } catch (e) {}
  }
  hint.querySelector('[data-dh-close]').addEventListener('click', close);
})();
