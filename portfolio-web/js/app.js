/* ==========================================================================
   Fatemeh Khazri — 36-Page Interactive Apple-Style Portfolio Engine
   ========================================================================== */

(function () {
  const root = document.getElementById('portfolioRoot');
  const navTabsEl = document.getElementById('navTabs');
  const navPagePill = document.getElementById('navPagePill');
  const pagerLabel = document.getElementById('pagerLabel');
  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');
  const replayPageBtn = document.getElementById('replayPageBtn');
  const openIndexBtn = document.getElementById('openIndexBtn');
  const indexModal = document.getElementById('indexModal');
  const indexGrid = document.getElementById('indexGrid');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');

  const pages = window.PORTFOLIO_PAGES || [];
  const chapters = window.PORTFOLIO_CHAPTERS || [];
  let currentPageNum = 1;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function themeClass(theme) {
    if (theme === 'dark') return 'theme-dark';
    if (theme === 'espresso') return 'theme-espresso';
    if (theme === 'stone') return 'theme-stone';
    if (theme === 'ivory') return 'theme-ivory';
    return '';
  }

  // ------------------------------------------------------------------------
  // 1. Render Top Chapter Tab Bar
  // ------------------------------------------------------------------------
  navTabsEl.innerHTML = chapters
    .map(
      (c, i) =>
        `<button type="button" class="nav-tab${i === 0 ? ' is-active' : ''}" data-target="${c.id}" data-chapter="${c.label}">${c.label}</button>`
    )
    .join('');

  // ------------------------------------------------------------------------
  // 2. Render All 36 Pages
  // ------------------------------------------------------------------------
  function renderPageContent(p) {
    const numStr = `${pad2(p.page)} / 36`;

    if (p.type === 'cover') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <div style="overflow:hidden;padding-bottom:0.06em;">
          <h1 class="cover-title" data-reveal="mask" data-delay="120">
            <span>Port</span><span class="word-folio">folio.</span>
          </h1>
        </div>
        <div class="artwork-stage" data-reveal="media" data-delay="260">
          <div class="artwork-frame" id="coverArtworkFrame" data-lightbox="${p.images[0]}">
            <img src="${p.images[0]}" alt="Persian-Inspired Golden Flight Cover Artwork" id="coverArtworkImg" />
            <div class="artwork-sheen"></div>
          </div>
        </div>
        <div class="cover-footer-row" data-reveal data-delay="360">
          <span style="letter-spacing:0.14em;font-size:clamp(12px,1.1vw,18px);">${p.subtitle}</span>
          <a href="${p.linkedin}" target="_blank" rel="noopener noreferrer" class="accent-link">
            My linkedin: ${p.linkedinText} ↗
          </a>
        </div>
        <div class="hairline-rule" data-reveal="rule" data-delay="420"></div>
        <div class="cover-footer-row" data-reveal data-delay="460" style="font-size:12px;letter-spacing:0.16em;opacity:0.75;">
          <span>${p.caption}</span>
          <span>${numStr}</span>
        </div>
      `;
    }

    if (p.type === 'profile') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.role}</span>
          <span class="page-eyebrow-accent">${p.eyebrowLeft}</span>
        </div>
        <div class="profile-editorial">
          <!-- Left Column: Tagline, Handwritten Note, Taped Sketch Card, Bio -->
          <div class="profile-col-left">
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="profile-tagline-block" data-reveal data-delay="80">
                Culture / Material<br />Form / Imagination
              </div>
              <div data-reveal data-delay="140">
                <span class="hand-note">hand first</span>
                <div class="taped-card tilt-left">
                  <div class="taped-card-imgs">
                    <img src="${p.sketches[0]}" alt="Handbag Sketch 1" data-lightbox="${p.sketches[0]}" loading="lazy" />
                    <img src="${p.sketches[1]}" alt="Handbag Sketch 2" data-lightbox="${p.sketches[1]}" loading="lazy" />
                  </div>
                  <div class="taped-card-label">HANDBAG SKETCH</div>
                </div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
              ${p.bio.map((line, i) => `<p class="lead-copy" style="font-size:13.5px;line-height:1.58;" data-reveal data-delay="${200 + i * 50}">${line}</p>`).join('')}
            </div>
          </div>

          <!-- Center Column: Fatemeh Khazri Banner + Seamless Cutout Portrait -->
          <div class="profile-center-stage">
            <h2 class="profile-name-banner" data-reveal data-delay="120">
              <span class="first">${p.nameFirst}</span> <span class="last">${p.nameLast}</span>
            </h2>
            <div class="profile-portrait-cutout" data-reveal="media" data-delay="260" data-lightbox="${p.portrait}">
              <img src="${p.portrait}" alt="Fatemeh Khazri Portrait" />
            </div>
          </div>

          <!-- Right Column: Taped Sketch Card + Editorial Education & GPA -->
          <div class="profile-col-right">
            <div class="taped-card tilt-right" data-reveal="media" data-delay="280">
              <div class="taped-card-imgs">
                <img src="${p.sketches[2]}" alt="Handbag Sketch 3" data-lightbox="${p.sketches[2]}" loading="lazy" />
                <img src="${p.sketches[3]}" alt="Handbag Sketch 4" data-lightbox="${p.sketches[3]}" loading="lazy" />
              </div>
              <div class="taped-card-label">HANDBAG SKETCH</div>
            </div>

            <div class="edu-block" data-reveal data-delay="340">
              <div class="edu-heading">EDUCATION</div>
              <div>
                <div class="edu-period">${p.education[0].period}</div>
                <div style="font-weight:700;font-size:13.5px;margin-top:2px;">${p.education[0].degree}</div>
                <div style="font-size:12.5px;opacity:0.75;">${p.education[0].school}</div>
              </div>
              <div>
                <div class="gpa-inline">
                  <span class="num">${p.gpa}</span>
                  <span style="font-size:14px;opacity:0.65;">${p.gpaMax}</span>
                </div>
                <div style="font-size:10px;letter-spacing:0.16em;opacity:0.68;">${p.gpaLabel}</div>
              </div>
              <div>
                <div class="edu-period">${p.education[1].period}</div>
                <div style="font-weight:700;font-size:13.5px;margin-top:2px;">${p.education[1].degree}</div>
                <div style="font-size:12.5px;opacity:0.75;">${p.education[1].school}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (p.type === 'journey') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:18px;">
          <h2 class="display-serif" style="font-size:clamp(42px,5vw,76px);" data-reveal data-delay="100">
            ${p.title} <span class="display-italic">${p.titleItalic}</span>
          </h2>
          <div class="journey-tabs" data-reveal data-delay="160">
            <button type="button" class="journey-tab-btn is-active" data-jtab="exp">Experience (2021–25)</button>
            <button type="button" class="journey-tab-btn" data-jtab="skills">Tools &amp; Expertise</button>
          </div>
        </div>
        <div class="timeline-grid" id="journeyExpPanel" data-reveal="media" data-delay="240">
          ${p.experience
            .map(
              (item) => `
            <div class="timeline-card">
              <div class="timeline-year">${item.year}</div>
              <div style="font-weight:700;font-size:16px;">${item.role}</div>
              <div style="font-size:12px;letter-spacing:0.06em;color:var(--accent-burgundy);margin:4px 0 8px;">${item.org}</div>
              <p style="font-size:13.5px;opacity:0.78;line-height:1.55;">${item.desc}</p>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="timeline-grid" id="journeySkillsPanel" style="display:none;">
          <div class="timeline-card">
            <div class="timeline-year">Tools</div>
            <div class="chip-row">${p.tools.map((t) => `<span class="skill-chip">${t}</span>`).join('')}</div>
          </div>
          <div class="timeline-card">
            <div class="timeline-year">Background</div>
            <div class="chip-row">${p.background.map((t) => `<span class="skill-chip">${t}</span>`).join('')}</div>
          </div>
          <div class="timeline-card">
            <div class="timeline-year">Expertise</div>
            <div class="chip-row">${p.expertise.map((t) => `<span class="skill-chip">${t}</span>`).join('')}</div>
          </div>
        </div>
      `;
    }

    if (p.type === 'works') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <h2 class="display-serif" style="font-size:clamp(42px,5vw,76px);" data-reveal data-delay="100">
          ${p.title} <span class="display-italic">${p.titleItalic}</span>
        </h2>
        <div class="works-grid" data-reveal="media" data-delay="220">
          ${p.works
            .map(
              (w) => `
            <button type="button" class="work-card" data-jump="${w.target}">
              <div class="work-card-img">
                <img src="${w.img}" alt="${w.title}" loading="lazy" />
              </div>
              <div class="work-card-body">
                <div>
                  <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;opacity:0.65;">${w.category}</div>
                  <div style="font-weight:700;font-size:15px;margin-top:3px;letter-spacing:0.03em;">${w.title}</div>
                </div>
                <span class="work-num">${w.num}</span>
              </div>
            </button>
          `
            )
            .join('')}
        </div>
      `;
    }

    if (p.type === 'opening') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <div class="opening-split">
          <div style="display:flex;flex-direction:column;gap:18px;">
            <span style="font-family:var(--font-display-serif);font-size:clamp(32px,4vw,54px);color:var(--page-accent,var(--accent-burgundy));" data-reveal data-delay="80">${p.projectNum}</span>
            <h2 class="opening-title" data-reveal data-delay="140">${p.title}</h2>
            <p class="lead-copy" data-reveal data-delay="210">${p.description}</p>
          </div>
          <div class="board-showcase" data-reveal="media" data-delay="300" data-lightbox="${p.images[0]}">
            <img src="${p.images[0]}" alt="${p.title}" loading="lazy" />
            <span class="board-zoom-hint">Click to Zoom ↗</span>
          </div>
        </div>
      `;
    }

    if (p.type === 'monolith-material') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <h2 class="display-serif" style="font-size:clamp(40px,4.8vw,72px);" data-reveal data-delay="100">
          ${p.title} <span class="display-italic">${p.titleItalic}</span>
        </h2>
        <p class="lead-copy" data-reveal data-delay="160">${p.description}</p>
        <div class="swatch-row" data-reveal data-delay="210">
          ${p.swatches
            .map(
              (s, i) => `
            <button type="button" class="swatch-pill${i === 0 ? ' is-active' : ''}" data-swatch-note="${s.name} (${s.hex}) — ${s.note}">
              <span class="swatch-dot" style="background:${s.hex};"></span>
              <span>${s.name} · <code>${s.hex}</code></span>
            </button>
          `
            )
            .join('')}
        </div>
        <div id="swatchActiveNote" style="font-size:13px;color:var(--accent-burgundy);font-style:italic;" data-reveal data-delay="240">
          ${p.swatches[0].name} (${p.swatches[0].hex}) — ${p.swatches[0].note}
        </div>
        <div class="multi-gallery" data-reveal="media" data-delay="300">
          ${p.images
            .map(
              (src, idx) => `
            <div class="gallery-tile" data-lightbox="${src}">
              <img src="${src}" alt="Monolith Material Study ${idx + 1}" loading="lazy" />
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    if (p.type === 'monolith-family') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <div class="opening-split">
          <div style="display:flex;flex-direction:column;gap:16px;">
            <h2 class="display-serif" style="font-size:clamp(38px,4.5vw,64px);" data-reveal data-delay="100">
              ${p.title} <span class="display-italic">${p.titleItalic}</span>
            </h2>
            <p class="lead-copy" data-reveal data-delay="160">${p.description}</p>
            <div class="table-scroll" data-reveal data-delay="220">
              <table class="specs-table">
                <thead><tr><th>Piece</th><th>W × D × H</th><th>Material</th></tr></thead>
                <tbody>
                  ${p.pieces.map((pc) => `<tr><td><strong>${pc.name}</strong></td><td>${pc.dims}</td><td>${pc.material}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:14px;" data-reveal="media" data-delay="300">
            ${p.images
              .map(
                (src, idx) => `
              <div class="board-showcase" data-lightbox="${src}">
                <img src="${src}" alt="Monolith Collection ${idx + 1}" loading="lazy" />
                <span class="board-zoom-hint">Click to Zoom ↗</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    }

    if (p.type === 'echo-moodboard') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <h2 class="display-serif" style="font-size:clamp(36px,4.4vw,64px);" data-reveal data-delay="100">
          ${p.title} <span class="display-italic">${p.titleItalic}</span>
        </h2>
        <div class="moodboard-canvas" data-reveal="media" data-delay="220">
          <div class="moodboard-backdrop" aria-hidden="true"></div>
          <div class="moodboard-grid">
            <div class="mb-item mb-obs mb-photo" data-lightbox="${p.images[0]}">
              <img src="${p.images[0]}" alt="Observations Sketch" loading="lazy" />
              <div class="mb-caption">Original Sketch · Water Ripple &amp; Contours</div>
            </div>
            <div class="mb-item mb-refract mb-photo" data-lightbox="${p.images[1]}">
              <img src="${p.images[1]}" alt="Light Refraction Crystal Discs" loading="lazy" />
              <div class="mb-caption">Light Refraction — Crystal Discs</div>
            </div>
            <div class="mb-item mb-macro mb-circle" data-lightbox="${p.images[2]}">
              <img src="${p.images[2]}" alt="Concentric Crystal Module Macro" loading="lazy" />
            </div>
            <div class="mb-item mb-facet mb-photo" data-lightbox="${p.images[3]}">
              <img src="${p.images[3]}" alt="Faceted Crystal Edge" loading="lazy" />
              <div class="mb-caption">Faceted Crystal Edge</div>
            </div>
            <div class="mb-item mb-arch mb-photo" data-lightbox="${p.images[4]}">
              <img src="${p.images[4]}" alt="Dark Architectural Atmosphere" loading="lazy" />
              <div class="mb-caption">Dark Architectural Atmosphere</div>
            </div>
            <div class="mb-item mb-sticky mb-sticky-1">
              Light as reflection,<br />not glow.
            </div>
            <div class="mb-item mb-diagram is-circle mb-ripple" aria-label="Water Ripple Study">
              <svg viewBox="0 0 160 160" width="100%" height="100%" style="max-width:150px;">
                <ellipse cx="80" cy="86" rx="64" ry="26" fill="none" stroke="rgba(214,176,106,0.45)" stroke-width="0.9"/>
                <ellipse cx="80" cy="86" rx="48" ry="19" fill="none" stroke="rgba(214,176,106,0.55)" stroke-width="0.9"/>
                <ellipse cx="80" cy="86" rx="32" ry="12" fill="none" stroke="rgba(214,176,106,0.7)" stroke-width="1"/>
                <ellipse cx="80" cy="86" rx="16" ry="6" fill="none" stroke="rgba(243,240,234,0.85)" stroke-width="1"/>
                <path d="M80 34 C86 48 89 56 80 62 C71 56 74 48 80 34 Z" fill="none" stroke="#F3F0EA" stroke-width="1.3"/>
              </svg>
              <div class="mb-caption" style="text-align:center;">Water Ripple Study</div>
            </div>
            <div class="mb-item mb-diagram is-ivory mb-contour" aria-label="Topographic Contours Diagram">
              <svg viewBox="0 0 160 120" width="100%" style="max-width:160px;">
                <path d="M22,62 C25,30 62,16 98,22 C132,28 144,56 132,84 C118,110 72,110 42,98 C24,90 20,76 22,62 Z" fill="none" stroke="#252321" stroke-width="0.9"/>
                <path d="M36,62 C40,38 68,28 96,34 C120,40 128,60 118,80 C106,98 72,98 50,88 C38,82 34,72 36,62 Z" fill="none" stroke="#252321" stroke-width="0.9"/>
                <path d="M50,62 C54,46 74,40 94,44 C110,48 114,62 106,74 C98,86 74,86 60,78 C52,74 48,68 50,62 Z" fill="none" stroke="#252321" stroke-width="0.9"/>
                <path d="M64,62 C68,54 80,50 92,54 C100,58 100,66 94,70 C86,76 74,74 68,68 Z" fill="none" stroke="#252321" stroke-width="0.9"/>
              </svg>
              <div class="mb-caption" style="color:#252321;">Topographic Contours</div>
            </div>
            <div class="mb-item mb-gold mb-photo" data-lightbox="${p.images[5]}">
              <img src="${p.images[5]}" alt="Brushed Gold Hardware" loading="lazy" />
              <div class="mb-caption">Brushed Gold Hardware</div>
            </div>
            <div class="mb-item mb-goal mb-photo" data-lightbox="${p.images[6]}">
              <img src="${p.images[6]}" alt="Goal — The One Module" loading="lazy" />
              <div class="mb-caption">Original Sketch · The One Module</div>
            </div>
            <div class="mb-item mb-sticky mb-sticky-2">
              Repetition · rhythm · depth · one point of light
            </div>
          </div>
        </div>
      `;
    }

    if (p.type === 'echo-vertical') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:12px 32px;">
          <h2 class="display-serif" style="font-size:clamp(38px,4.6vw,68px);" data-reveal data-delay="100">
            ${p.title} <span class="display-italic">${p.titleItalic}</span>
          </h2>
          <p class="lead-copy" style="max-width:52ch;" data-reveal data-delay="160">${p.description}</p>
        </div>
        <div class="echo-vert-hero" data-reveal="media" data-delay="240" data-lightbox="${p.images[0]}">
          <img src="${p.images[0]}" alt="Echo Vertical Composition Staircase" loading="lazy" />
        </div>
        <div class="echo-vert-bottom" data-reveal data-delay="320">
          <div class="echo-pillars">
            ${p.pillars
              .map(
                (pl) => `
              <div class="echo-pillar">
                <h4>${pl.title}</h4>
                <p>${pl.text}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="echo-detail-thumb" data-lightbox="${p.images[1]}">
            <img src="${p.images[1]}" alt="Module Column Detail" loading="lazy" />
          </div>
        </div>
      `;
    }

    if (p.type === 'gallery') {
      const gridClass =
        p.page === 30
          ? 'multi-gallery cols-echo-vert'
          : p.images.length === 2
          ? 'multi-gallery cols-2'
          : 'multi-gallery';
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <h2 class="display-serif" style="font-size:clamp(38px,4.6vw,68px);" data-reveal data-delay="100">
          ${p.title} ${p.titleItalic ? `<span class="display-italic">${p.titleItalic}</span>` : ''}
        </h2>
        <p class="lead-copy" data-reveal data-delay="160">${p.description}</p>
        <div class="${gridClass}" data-reveal="media" data-delay="260">
          ${p.images
            .map(
              (src, idx) => `
            <div class="gallery-tile" data-lightbox="${src}">
              <img src="${src}" alt="${p.title} ${idx + 1}" loading="lazy" />
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }

    if (p.type === 'outro') {
      return `
        <div class="page-eyebrow" data-reveal data-delay="40">
          <span>${p.eyebrowLeft}</span>
          <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
        </div>
        <div class="outro-layout">
          <div style="display:flex;flex-direction:column;gap:16px;">
            <h2 class="outro-title" data-reveal data-delay="100">
              ${p.title} <span class="italic">${p.titleItalic}</span>
            </h2>
            <div style="margin-top:4px;" data-reveal data-delay="160">
              <div style="font-size:20px;font-weight:700;">Fatemeh Khazri</div>
              <div style="font-size:15px;opacity:0.78;margin-top:2px;">${p.role}</div>
            </div>
            <p style="font-size:12px;letter-spacing:0.15em;opacity:0.68;text-transform:uppercase;" data-reveal data-delay="200">${p.tagline}</p>
            <div class="hairline-rule" data-reveal="rule" data-delay="230"></div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:14px;" data-reveal data-delay="260">
              <a href="${p.linkedin}" target="_blank" rel="noopener noreferrer" class="accent-link">My linkedin: ${p.linkedinText} ↗</a>
              <span style="opacity:0.82;">My phone number: ${p.phone}</span>
            </div>
            <div style="margin-top:10px;" data-reveal data-delay="300">
              <button type="button" class="nav-grid-btn" data-jump="page-01">↑ Back to Cover</button>
            </div>
          </div>
          <div class="board-showcase" data-reveal="media" data-delay="280" data-lightbox="${p.images[0]}">
            <img src="${p.images[0]}" alt="Thank You Artwork" loading="lazy" />
            <span class="board-zoom-hint">Click to Zoom ↗</span>
          </div>
        </div>
      `;
    }

    // Default: 'board' (Pages 6–11, 13–16, 18–20, 25, 31, 33–35)
    return `
      <div class="page-eyebrow" data-reveal data-delay="40">
        <span>${p.eyebrowLeft}</span>
        <span class="page-eyebrow-accent">${p.eyebrowRight}</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:12px 32px;">
        <h2 class="display-serif" style="font-size:clamp(34px,4.2vw,62px);" data-reveal data-delay="100">
          ${p.title} ${p.titleItalic ? `<span class="display-italic">${p.titleItalic}</span>` : ''}
        </h2>
        <p class="lead-copy" style="max-width:52ch;" data-reveal data-delay="160">${p.description}</p>
      </div>
      <div class="board-showcase" data-reveal="media" data-delay="260" data-lightbox="${p.images[0]}">
        <img src="${p.images[0]}" alt="${p.title}" loading="lazy" />
        <span class="board-zoom-hint">Click to Zoom ↗</span>
      </div>
    `;
  }

  root.innerHTML = pages
    .map(
      (p) => `
    <section
      class="portfolio-page ${themeClass(p.theme)}"
      id="page-${pad2(p.page)}"
      data-page="${p.page}"
      data-chapter="${p.chapter}"
      data-dark="${p.theme === 'dark' || p.theme === 'espresso' ? '1' : '0'}"
    >
      <div class="page-inner">
        ${renderPageContent(p)}
      </div>
    </section>
  `
    )
    .join('');

  // Render 36-Page Overview Grid
  indexGrid.innerHTML = pages
    .map(
      (p) => `
    <button type="button" class="index-item" data-jump="page-${pad2(p.page)}">
      <div style="font-size:11px;letter-spacing:0.14em;color:var(--accent-burgundy);">PAGE ${pad2(p.page)} · ${p.chapter.toUpperCase()}</div>
      <div style="font-weight:700;font-size:14px;margin-top:4px;">${p.title || p.nameFirst + ' ' + p.nameLast} ${p.titleItalic || ''}</div>
    </button>
  `
    )
    .join('');

  // ------------------------------------------------------------------------
  // 3. Sequential Reveal Choreography per Section (Text -> Media)
  // ------------------------------------------------------------------------
  function revealSection(section) {
    const items = section.querySelectorAll('[data-reveal]');
    items.forEach((el) => {
      const delay = Number(el.dataset.delay || 0);
      window.setTimeout(() => el.classList.add('is-visible'), delay);
    });
  }

  function replaySection(section) {
    const items = section.querySelectorAll('[data-reveal]');
    items.forEach((el) => el.classList.remove('is-visible'));
    void section.offsetHeight;
    revealSection(section);
  }

  const pageSections = Array.from(document.querySelectorAll('.portfolio-page'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealSection(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          const sec = entry.target;
          currentPageNum = Number(sec.dataset.page);
          const ch = sec.dataset.chapter;
          const isDark = sec.dataset.dark === '1';

          document.body.classList.toggle('is-dark-section', isDark);
          navPagePill.textContent = `${pad2(currentPageNum)} / 36`;
          pagerLabel.textContent = `${pad2(currentPageNum)} / 36`;
          prevBtn.disabled = currentPageNum <= 1;
          nextBtn.disabled = currentPageNum >= pages.length;

          const activeChapter = [...chapters].reverse().find((c) => currentPageNum >= c.page) || chapters[0];
          document.querySelectorAll('.nav-tab').forEach((tab) => {
            const isActive = activeChapter && tab.dataset.chapter === activeChapter.label;
            tab.classList.toggle('is-active', isActive);
            if (isActive) {
              tab.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
            }
          });
        }
      });
    },
    { threshold: [0.4, 0.65] }
  );

  pageSections.forEach((sec) => {
    revealObserver.observe(sec);
    activeObserver.observe(sec);
  });

  // Ensure Page 1 reveals immediately on load
  if (pageSections[0]) revealSection(pageSections[0]);

  // ------------------------------------------------------------------------
  // 4. Interactive Controls (Jump, Pager, Tabs, Swatches, Tilt, Lightbox)
  // ------------------------------------------------------------------------
  function jumpToPageId(id) {
    const target = document.getElementById(id);
    if (target) {
      indexModal.classList.remove('is-open');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-target]');
    if (tab) return jumpToPageId(tab.dataset.target);

    const jump = e.target.closest('[data-jump]');
    if (jump) return jumpToPageId(jump.dataset.jump);

    const lb = e.target.closest('[data-lightbox]');
    if (lb) {
      lightboxImg.src = lb.dataset.lightbox;
      lightboxModal.classList.add('is-open');
      return;
    }

    const jtab = e.target.closest('[data-jtab]');
    if (jtab) {
      document.querySelectorAll('.journey-tab-btn').forEach((b) => b.classList.remove('is-active'));
      jtab.classList.add('is-active');
      const showExp = jtab.dataset.jtab === 'exp';
      document.getElementById('journeyExpPanel').style.display = showExp ? 'grid' : 'none';
      document.getElementById('journeySkillsPanel').style.display = showExp ? 'none' : 'grid';
      return;
    }

    const sw = e.target.closest('[data-swatch-note]');
    if (sw) {
      document.querySelectorAll('.swatch-pill').forEach((b) => b.classList.remove('is-active'));
      sw.classList.add('is-active');
      const noteEl = document.getElementById('swatchActiveNote');
      if (noteEl) noteEl.textContent = sw.dataset.swatchNote;
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentPageNum > 1) jumpToPageId(`page-${pad2(currentPageNum - 1)}`);
  });

  nextBtn.addEventListener('click', () => {
    if (currentPageNum < pages.length) jumpToPageId(`page-${pad2(currentPageNum + 1)}`);
  });

  replayPageBtn.addEventListener('click', () => {
    const activeSec = document.getElementById(`page-${pad2(currentPageNum)}`);
    if (activeSec) replaySection(activeSec);
  });

  openIndexBtn.addEventListener('click', () => indexModal.classList.add('is-open'));
  document.getElementById('closeIndexBtn').addEventListener('click', () => indexModal.classList.remove('is-open'));
  document.getElementById('closeLightboxBtn').addEventListener('click', () => lightboxModal.classList.remove('is-open'));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove('is-open');
  });
  indexModal.addEventListener('click', (e) => {
    if (e.target === indexModal) indexModal.classList.remove('is-open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      indexModal.classList.remove('is-open');
      lightboxModal.classList.remove('is-open');
    } else if (e.key === 'ArrowRight' && currentPageNum < pages.length) {
      jumpToPageId(`page-${pad2(currentPageNum + 1)}`);
    } else if (e.key === 'ArrowLeft' && currentPageNum > 1) {
      jumpToPageId(`page-${pad2(currentPageNum - 1)}`);
    }
  });

  // Cover 3D Tilt + Specular Sheen
  const coverFrame = document.getElementById('coverArtworkFrame');
  const coverImg = document.getElementById('coverArtworkImg');
  if (coverFrame && coverImg) {
    coverFrame.addEventListener('mousemove', (e) => {
      const r = coverFrame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width;
      const ny = (e.clientY - r.top) / r.height;
      coverFrame.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
      coverFrame.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
      const rx = (0.5 - ny) * 2.4;
      const ry = (nx - 0.5) * 3.2;
      coverFrame.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      coverImg.style.transform = `translate3d(${(-ry * 2.2).toFixed(1)}px, ${(rx * 2.2).toFixed(1)}px, 0) scale(1.02)`;
    });
    coverFrame.addEventListener('mouseleave', () => {
      coverFrame.style.transform = 'rotateX(0deg) rotateY(0deg)';
      coverImg.style.transform = 'translate3d(0,0,0) scale(1)';
    });
  }
})();
