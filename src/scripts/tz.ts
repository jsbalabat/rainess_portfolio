import { convertWorkHoursToManila, getSortedTimeZones } from './tz-core';

const DEFAULT_ZONE = 'America/Los_Angeles';

function renderResult(
  resEl: HTMLElement,
  clientRange: string,
  manilaRange: string,
  animate: boolean
): void {
  const clientSpan = document.createElement('span');
  clientSpan.textContent = clientRange;

  const manilaSpan = document.createElement('span');
  manilaSpan.textContent = manilaRange;

  resEl.replaceChildren(
    document.createTextNode('Your '),
    clientSpan,
    document.createTextNode(' is '),
    manilaSpan,
    document.createTextNode(' for me.')
  );

  if (animate) {
    resEl.classList.remove('out-animate');
    void resEl.offsetWidth;
    resEl.classList.add('out-animate');
  }
}

export function initTimeZoneConverter(): void {
  const sel = document.getElementById('tz') as HTMLSelectElement | null;
  const res = document.getElementById('res');
  if (!sel || !res) return;

  const now = new Date();
  const zones = getSortedTimeZones(now);

  sel.replaceChildren();
  for (const z of zones) {
    const option = document.createElement('option');
    option.value = z.iana;
    option.textContent = z.optionText;
    if (z.iana === DEFAULT_ZONE) option.selected = true;
    sel.appendChild(option);
  }

  const update = (animate: boolean) => {
    try {
      const { clientRange, manilaRange } = convertWorkHoursToManila(sel.value, new Date());
      renderResult(res, clientRange, manilaRange, animate);
    } catch {
      res.textContent = 'Philippine Time is UTC+8.';
    }
  };

  sel.addEventListener('change', () => update(true));
  update(false);
}

initTimeZoneConverter();
