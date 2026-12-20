const doc = document;
const root = doc.documentElement;
const nav = doc.querySelector<HTMLElement>('nav');
const navList = doc.querySelector<HTMLUListElement>('nav ul');
const navPill = doc.querySelector<HTMLElement>('.nav-pill');
const navLinks = Array.from(doc.querySelectorAll<HTMLAnchorElement>('nav ul a[href^="#"]'));
const reduceMotion =
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PILL_BASE_WIDTH = 100;
let activeLink: HTMLAnchorElement | null = null;
let scrollTicking = false;
let pillScrollTicking = false;

function positionNavPill(link: HTMLAnchorElement | null): void {
  if (!navPill || !navList) return;
  if (!link) {
    navPill.classList.remove('visible');
    return;
  }
  const listRect = navList.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const x = linkRect.left - listRect.left + navList.scrollLeft;
  const scale = linkRect.width / PILL_BASE_WIDTH;
  navPill.style.setProperty('--pill-x', `${x.toFixed(1)}px`);
  navPill.style.setProperty('--pill-s', scale.toFixed(4));
  navPill.classList.add('visible');
}

function centerNavLinkInList(link: HTMLAnchorElement): void {
  if (!navList || navList.scrollWidth <= navList.clientWidth + 1) return;
  const listRect = navList.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  const linkLeftInScroll = linkRect.left - listRect.left + navList.scrollLeft;
  const targetLeft = linkLeftInScroll - (navList.clientWidth - linkRect.width) / 2;
  const maxScroll = navList.scrollWidth - navList.clientWidth;
  navList.scrollTo({
    left: Math.max(0, Math.min(maxScroll, targetLeft)),
    behavior: reduceMotion ? 'auto' : 'smooth',
  });
}

function setActiveNav(sectionId: string | null): void {
  const targetHref = sectionId ? `#${sectionId}` : null;
  let matched: HTMLAnchorElement | null = null;

  for (const link of navLinks) {
    const isMatch = targetHref !== null && link.getAttribute('href') === targetHref;
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
      matched = link;
    } else {
      link.removeAttribute('aria-current');
    }
  }

  const changed = matched !== activeLink;
  activeLink = matched;
  positionNavPill(matched);
  if (changed && matched) {
    centerNavLinkInList(matched);
  }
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
window.addEventListener('resize', () => positionNavPill(activeLink), { passive: true });

navList?.addEventListener(
  'scroll',
  () => {
    if (pillScrollTicking) return;
    pillScrollTicking = true;
    requestAnimationFrame(() => {
      pillScrollTicking = false;
      positionNavPill(activeLink);
    });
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
  if ('IntersectionObserver' in window) {
    root.classList.add('js');

    // Pause off-screen looping animations (.ribbon, portrait float, gradient shimmer)
    const animEls = doc.querySelectorAll<HTMLElement>('[data-anim]');
    const animObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('in-view', entry.isIntersecting);
        }
      },
      { rootMargin: '80px 0px 80px 0px' }
    );
    animEls.forEach((el) => animObserver.observe(el));

    // Staggered section reveals
    const revealEls = doc.querySelectorAll<HTMLElement>(
      '.hero .lede,.hero .btns,section>.wrap>h2,.sub,.rows>.row,.cols>div,.pa2,.grp,.tool,.panel,.grads img,.ci li,.sc>*'
    );
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          revealObserver.unobserve(el);
          const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
          const idx = siblings.indexOf(el);
          el.style.transitionDelay = `${Math.min(Math.max(idx, 0), 7) * 60}ms`;
          requestAnimationFrame(() => el.classList.add('in'));
          window.setTimeout(() => {
            el.classList.remove('rv', 'in');
            el.style.transitionDelay = '';
          }, 1200);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    revealEls.forEach((el) => {
      el.classList.add('rv');
      revealObserver.observe(el);
    });
  }

  // Single delegated pointer handler for 3D tilt + specular glare (--mx / --my)
  const finePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer) {
    const maxTilt = 3;
    let activeTilt: HTMLElement | null = null;

    const resetTilt = (el: HTMLElement) => {
      el.classList.remove('is-tilting');
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    };

    doc.addEventListener(
      'pointermove',
      (e: PointerEvent) => {
        const target = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-tilt]') : null;
        if (activeTilt && activeTilt !== target) {
          resetTilt(activeTilt);
          activeTilt = null;
        }
        if (!target) return;
        activeTilt = target;
        const rect = target.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        target.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        target.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        target.style.setProperty('--rx', `${((0.5 - py) * maxTilt * 2).toFixed(2)}deg`);
        target.style.setProperty('--ry', `${((px - 0.5) * maxTilt * 2).toFixed(2)}deg`);
        target.classList.add('is-tilting');
      },
      { passive: true }
    );

    doc.addEventListener('pointerleave', () => {
      if (activeTilt) {
        resetTilt(activeTilt);
        activeTilt = null;
      }
    });
  }
}
