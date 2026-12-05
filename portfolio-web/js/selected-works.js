/* Selected Works — studio wall + project shelf interactions.
   Books jump to the existing project pages (data-jump is handled in app.js). */
(function () {
  const root = document.querySelector('.fk-selected-works');
  if (!root) return;

  const books = [...root.querySelectorAll('.fk-book')];
  const studio = root.querySelector('[data-fk-studio]');
  const activeTitle = root.querySelector('[data-fk-active-title]');
  const activeDescription = root.querySelector('[data-fk-active-description]');
  const activeIndex = root.querySelector('.fk-active-index');
  const activeOpen = root.querySelector('[data-fk-active-open]');
  const touchOnly = window.matchMedia('(hover: none)').matches;

  function selectBook(book) {
    books.forEach((b) => {
      const on = b === book;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    activeTitle.textContent = book.dataset.title;
    activeDescription.textContent = book.dataset.desc;
    activeIndex.textContent = `${book.dataset.num} / 06`;
    activeOpen.dataset.jump = book.dataset.project;
  }

  books.forEach((book) => {
    book.addEventListener('pointerenter', () => selectBook(book));
    book.addEventListener('focus', () => selectBook(book));
    // Touch: first tap pulls the book out, second tap opens the project.
    book.addEventListener('click', (e) => {
      if (touchOnly && !book.classList.contains('is-active')) {
        e.stopPropagation();
        selectBook(book);
      }
    });
  });

  // Gentle pointer parallax
  let frame = 0;
  if (studio && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    studio.addEventListener('pointermove', (e) => {
      const r = studio.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 16;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 10;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        studio.style.setProperty('--fk-parallax-x', `${x.toFixed(1)}px`);
        studio.style.setProperty('--fk-parallax-y', `${y.toFixed(1)}px`);
      });
    });
    studio.addEventListener('pointerleave', () => {
      studio.style.setProperty('--fk-parallax-x', '0px');
      studio.style.setProperty('--fk-parallax-y', '0px');
    });
  }

  // Draggable moodboard papers and notes (mouse, touch, arrow keys)
  root.querySelectorAll('[data-fk-drag]').forEach((item) => {
    let drag = null;
    item.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      drag = {
        id: e.pointerId, sx: e.clientX, sy: e.clientY,
        bx: parseFloat(item.dataset.dragX || '0'), by: parseFloat(item.dataset.dragY || '0'),
        moved: false
      };
      item.setPointerCapture?.(e.pointerId);
      item.classList.add('is-dragging');
    });
    item.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
      if (!drag.moved) return;
      const pr = item.parentElement.getBoundingClientRect();
      const ir = item.getBoundingClientRect();
      const x = Math.max(pr.left - ir.left + drag.bx, Math.min(pr.right - ir.right + drag.bx, drag.bx + dx));
      const y = Math.max(pr.top - ir.top + drag.by, Math.min(pr.bottom - ir.bottom + drag.by, drag.by + dy));
      item.style.setProperty('--fk-drag-x', `${x}px`);
      item.style.setProperty('--fk-drag-y', `${y}px`);
      item.dataset.dragX = String(x);
      item.dataset.dragY = String(y);
    });
    const end = (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      item.classList.remove('is-dragging');
      drag = null;
    };
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => item.addEventListener(t, end));
    item.addEventListener('keydown', (e) => {
      const s = e.shiftKey ? 12 : 4;
      const d = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key];
      if (!d) return;
      e.preventDefault();
      e.stopPropagation(); // don't trigger the site's page-to-page arrow navigation
      const x = parseFloat(item.dataset.dragX || '0') + d[0];
      const y = parseFloat(item.dataset.dragY || '0') + d[1];
      item.dataset.dragX = String(x);
      item.dataset.dragY = String(y);
      item.style.setProperty('--fk-drag-x', `${x}px`);
      item.style.setProperty('--fk-drag-y', `${y}px`);
    });
  });
})();
