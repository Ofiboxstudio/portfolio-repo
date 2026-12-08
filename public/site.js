// Theme switch — dark by default; the visitor's choice is remembered on their device
const themeButtons = document.querySelectorAll('[data-theme-set]');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function applyTheme(theme, animate) {
    const root = document.documentElement;
    if (animate) {
        root.classList.add('theme-anim');
        setTimeout(() => root.classList.remove('theme-anim'), 450);
    }
    root.setAttribute('data-theme', theme);
    themeButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeSet === theme)));
    if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#F4EFE5' : '#0F0F0E');
}
applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);
themeButtons.forEach(b => b.addEventListener('click', () => {
    applyTheme(b.dataset.themeSet, true);
    try { localStorage.setItem('theme', b.dataset.themeSet); } catch (e) {}
}));

// Mobile menu — the nav links drop down from the fixed bar on small screens
const navRoot = document.querySelector('nav');
const navToggle = document.getElementById('navToggle');
function setMenu(open) {
    navRoot.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
if (navRoot && navToggle) {
    navToggle.addEventListener('click', () => setMenu(!navRoot.classList.contains('nav-open')));
    navRoot.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('click', e => { if (!navRoot.contains(e.target)) setMenu(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
}

// Modal video playback (only on pages that have videos)
if (document.getElementById('modal')) {
    const modal = document.getElementById('modal');
    const modalInner = document.getElementById('modalInner');
    const modalIframe = document.getElementById('modalIframe');
    const modalClose = document.getElementById('modalClose');

    document.querySelectorAll('[data-video]').forEach(el => {
        el.addEventListener('click', e => {
            e.preventDefault();
            const id = el.getAttribute('data-video');
            // Opened straight from disk (file://) there is no site address to send,
            // so YouTube blocks the embedded player with "Error 153".
            // In that case open the video on YouTube instead. The live site is unaffected.
            if (location.protocol === 'file:') {
                window.open(`https://www.youtube.com/watch?v=${id}`, '_blank', 'noopener');
                return;
            }
            modalInner.classList.toggle('vertical', el.getAttribute('data-orientation') === 'vertical');
            modalIframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closeModal() {
        modal.classList.remove('active');
        modalIframe.src = '';
        modalInner.classList.remove('vertical');
        document.body.style.overflow = '';
    }
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

// Easter egg: type "draw"
let buffer = '';
document.addEventListener('keydown', e => {
    buffer = (buffer + e.key.toLowerCase()).slice(-4);
    if (buffer === 'draw') {
        const doodle = document.createElement('div');
        doodle.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);font-family:var(--font-display);font-size:200px;color:#FF5722;font-style:italic;z-index:10000;pointer-events:none;animation:fadeout 2s forwards;';
        doodle.textContent = '✦';
        document.body.appendChild(doodle);
        setTimeout(() => doodle.remove(), 2000);
    }
});
const style = document.createElement('style');
style.textContent = '@keyframes fadeout{0%{opacity:0;transform:translate(-50%,-50%) scale(0.5)}40%{opacity:1;transform:translate(-50%,-50%) scale(1.2)}100%{opacity:0;transform:translate(-50%,-50%) scale(2)}}';
document.head.appendChild(style);

// === Engagement layer (Tier 1) ===
document.addEventListener('DOMContentLoaded', function () {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lenis smooth scroll
  let lenis = null;
  if (window.Lenis && !reduceMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false
    });
    (function lenisRaf(time) {
      lenis.raf(time);
      requestAnimationFrame(lenisRaf);
    })();
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href');
        if (href === '#' || href === '#top') {
          e.preventDefault();
          lenis.scrollTo(0);
        } else if (href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -40 });
          }
        }
      });
    });
  }

  // Scroll reveals
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealEls = document.querySelectorAll([
      '.marquee',
      'section .section-label',
      'section .section-title',
      'section .section-intro',
      '.video-card',
      '.about-prose',
      '.capabilities',
      '.pov',
      '.practice-row',
      '.process-intro',
      '.process-panel',
      '.stack-group',
      '.contact',
      '.footer-top > div'
    ].join(','));
    const revealIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px' });
    revealEls.forEach(el => revealIO.observe(el));
    // Safety: force-reveal anything still hidden after 2.5s
    setTimeout(() => {
      revealEls.forEach(el => el.classList.add('is-in'));
    }, 2500);
  } else {
    document.querySelectorAll('.js-on .reveal, .js-on [class*="reveal"]').forEach(el => el.classList.add('is-in'));
  }

  // Nav scroll behavior + progress bar
  const navEl = document.querySelector('nav');
  const navProgress = document.getElementById('navProgress');
  const contactFab = document.getElementById('contactFab');
  const contactEl = document.getElementById('contact');
  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    navEl.classList.toggle('is-scrolled', y > 60);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
    navProgress.style.width = pct + '%';
    // Floating contact button: show after the first screen, hide once the contact section is on screen
    if (contactFab && contactEl) {
      const reached = contactEl.getBoundingClientRect().top < window.innerHeight - 80;
      contactFab.classList.toggle('is-visible', y > window.innerHeight * 0.6 && !reached);
    }
  }
  if (lenis) {
    lenis.on('scroll', onScroll);
  } else {
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  onScroll();

  // Active nav section
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sectionMap = new Map();
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href.startsWith('#')) return;
    const el = document.getElementById(href.slice(1));
    if (el) sectionMap.set(el, link);
  });
  if ('IntersectionObserver' in window && sectionMap.size) {
    const sectionIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const link = sectionMap.get(entry.target);
        if (link && entry.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sectionMap.forEach((_, el) => sectionIO.observe(el));
  }
});
