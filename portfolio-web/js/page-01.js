/* ==========================================================================
   Page 01 — Interactive Apple-Style Motion & Parallax
   ========================================================================== */

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));

  function playEntrance() {
    revealItems.forEach((el) => el.classList.remove('is-visible'));

    // Force reflow so replaying the intro restarts CSS transitions cleanly
    void document.body.offsetHeight;

    revealItems.forEach((el) => {
      const delay = prefersReducedMotion ? 0 : Number(el.dataset.delay || 0);
      window.setTimeout(() => {
        el.classList.add('is-visible');
      }, delay);
    });
  }

  // Run entrance choreography on load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', playEntrance);
  } else {
    playEntrance();
  }

  // Replay Intro button in the floating dock
  const replayBtn = document.getElementById('replayIntroBtn');
  if (replayBtn) {
    replayBtn.addEventListener('click', playEntrance);
  }

  // Tactile 3D tilt + inner depth parallax on the hero artwork
  const frame = document.getElementById('artworkFrame');
  const img = document.getElementById('artworkImg');

  if (frame && img && !prefersReducedMotion) {
    let rafId = null;
    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;

    function animateTilt() {
      currentRx += (targetRx - currentRx) * 0.12;
      currentRy += (targetRy - currentRy) * 0.12;

      frame.style.transform = `rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg)`;
      img.style.transform = `translate3d(${(-currentRy * 2.4).toFixed(2)}px, ${(currentRx * 2.4).toFixed(2)}px, 0) scale(1.02)`;

      if (Math.abs(targetRx - currentRx) > 0.01 || Math.abs(targetRy - currentRy) > 0.01) {
        rafId = window.requestAnimationFrame(animateTilt);
      } else {
        rafId = null;
      }
    }

    frame.addEventListener('mousemove', (e) => {
      const rect = frame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;   // 0..1
      const ny = (e.clientY - rect.top) / rect.height;   // 0..1

      // Update specular sheen position
      frame.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
      frame.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);

      // Subtle Apple-like tilt (max ~1.6 deg)
      targetRy = (nx - 0.5) * 3.2;
      targetRx = (0.5 - ny) * 2.4;

      if (!rafId) {
        rafId = window.requestAnimationFrame(animateTilt);
      }
    });

    frame.addEventListener('mouseleave', () => {
      targetRx = 0;
      targetRy = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(animateTilt);
      }
    });
  }
})();
