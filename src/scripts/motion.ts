const doc = document;
const root = doc.documentElement;
const nav = doc.querySelector<HTMLElement>('nav');
const navList = doc.querySelector<HTMLUListElement>('nav ul');
const navPill = doc.querySelector<HTMLElement>('.nav-pill');
const navLinks = Array.from(doc.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'));
const reduceMotion =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let activeLink: HTMLAnchorElement | null = null;
let scrollTicking = false;

function positionNavPill(link: HTMLAnchorElement | null): void {
  if (!navPill || !navList) return;
  if (!link) {
    navPill.classList.remove('visible');
    return;
  }
  const listRect = navList.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const x = linkRect.left - listRect.left + navList.scrollLeft;
  navPill.style.setProperty('--pill-x', `${x.toFixed(1)}px`);
  navPill.style.setProperty('--pill-w', `${linkRect.width.toFixed(1)}px`);
  navPill.classList.add('visible');
}

function setActiveNav(sectionId: string | null): void {
  const targetHref = sectionId ? `#${sectionId}` : null;
  let matched: HTMLAnchorElement | null = null;

  for (const link of navLinks) {
    const isMatch = targetHref !== null && link.getAttribute('href') === targetHref;
    link.classList.toggle('active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
      matched = link;
    } else {
      link.removeAttribute('aria-current');
    }
  }

  activeLink = matched;
  positionNavPill(matched);
}

function onScrollFrame(): void {
  scrollTicking = false;
  const scrollY = window.scrollY || root.scrollTop;

  if (nav) {
    const wasFloated = nav.classList.contains('floated');
    const shouldFloat = scrollY > 60;
    if (wasFloated !== shouldFloat) {
      nav.classList.toggle('floated', shouldFloat);
      requestAnimationFrame(() => positionNavPill(activeLink));
    }
  }

  if (!reduceMotion) {
    const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    root.style.setProperty('--scroll-y', progress.toFixed(4));
    root.style.setProperty('--ribbon-shift', `${(scrollY * 0.08).toFixed(1)}px`);
  }
}

function handleScroll(): void {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(onScrollFrame);
  }
}

onScrollFrame();
window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener(
  'resize',
  () => {
    positionNavPill(activeLink);
  },
  { passive: true }
);

// Active section observer for sliding nav pill
if ('IntersectionObserver' in window && navLinks.length > 0) {
  const linkBySection = new Map<string, string>();
  for (const link of navLinks) {
    const id = link.getAttribute('href')?.slice(1);
    if (id) linkBySection.set(id, id);
  }
  linkBySection.set('practice', 'work');

  const sections = Array.from(doc.querySelectorAll<HTMLElement>('main section[id]')).filter(
    (sec) => linkBySection.has(sec.id)
  );
  const ratios = new Map<string, number>();

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      }

      let bestId: string | null = null;
      let bestRatio = 0;
      for (const sec of sections) {
        const ratio = ratios.get(sec.id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = sec.id;
        }
      }

      if (bestId) {
        setActiveNav(linkBySection.get(bestId) ?? bestId);
      } else if ((window.scrollY || root.scrollTop) < 180) {
        setActiveNav(null);
      }
    },
    {
      threshold: [0, 0.15, 0.35, 0.6],
      rootMargin: '-18% 0px -45% 0px',
    }
  );

  for (const sec of sections) {
    sectionObserver.observe(sec);
  }

  for (const link of navLinks) {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href')?.slice(1) ?? null;
      if (id) setActiveNav(id);
    });
  }
}

if (!reduceMotion) {
  // Staggered section reveals via IntersectionObserver
  if ('IntersectionObserver' in window) {
    const revealEls = doc.querySelectorAll<HTMLElement>(
      '.hero .lede,.hero .btns,section>.wrap>h2,.sub,.rows>.row,.cols>div,.pa2,.grp,.tool,.panel,.grads img,.ci li,.sc>*'
    );
    root.classList.add('js');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          revealObserver.unobserve(el);
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
          const idx = siblings.indexOf(el);
          el.style.transitionDelay = `${Math.min(Math.max(idx, 0), 7) * 70}ms`;
          requestAnimationFrame(() => el.classList.add('in'));
          window.setTimeout(() => {
            el.classList.remove('rv', 'in');
            el.style.transitionDelay = '';
          }, 1600);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    revealEls.forEach((el) => {
      el.classList.add('rv');
      revealObserver.observe(el);
    });
  }

  // Pointer-reactive glass card 3D tilt + specular glare (--mx / --my)
  const finePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer) {
    const tiltEls = doc.querySelectorAll<HTMLElement>('[data-tilt]');
    const maxTilt = 3;

    tiltEls.forEach((el) => {
      el.addEventListener('pointermove', (e: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt * 2;
        const ry = (px - 0.5) * maxTilt * 2;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
        el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        el.classList.add('is-tilting');
      });

      el.addEventListener('pointerleave', () => {
        el.classList.remove('is-tilting');
        el.style.removeProperty('--rx');
        el.style.removeProperty('--ry');
      });
    });
  }
}
