export interface TimeZoneEntry {
  readonly label: string;
  readonly iana: string;
}

export interface TimeZoneParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  weekday: string;
}

export interface WorkHoursConversion {
  clientRange: string;
  manilaRange: string;
  clientOffsetMinutes: number;
}

export const MANILA_TZ = 'Asia/Manila';

export const TIME_ZONES: readonly TimeZoneEntry[] = [
  { label: 'Hawaii', iana: 'Pacific/Honolulu' },
  { label: 'Alaska', iana: 'America/Anchorage' },
  { label: 'U.S. Pacific', iana: 'America/Los_Angeles' },
  { label: 'U.S. Mountain', iana: 'America/Denver' },
  { label: 'Arizona', iana: 'America/Phoenix' },
  { label: 'U.S. Central', iana: 'America/Chicago' },
  { label: 'U.S. Eastern', iana: 'America/New_York' },
  { label: 'Atlantic Canada', iana: 'America/Halifax' },
  { label: 'Mexico City', iana: 'America/Mexico_City' },
  { label: 'São Paulo, Brazil', iana: 'America/Sao_Paulo' },
  { label: 'United Kingdom', iana: 'Europe/London' },
  { label: 'Paris / Berlin', iana: 'Europe/Paris' },
  { label: 'Athens / Helsinki', iana: 'Europe/Athens' },
  { label: 'South Africa', iana: 'Africa/Johannesburg' },
  { label: 'Dubai', iana: 'Asia/Dubai' },
  { label: 'India', iana: 'Asia/Kolkata' },
  { label: 'Singapore / Hong Kong', iana: 'Asia/Singapore' },
  { label: 'Perth, Australia', iana: 'Australia/Perth' },
  { label: 'Japan / Korea', iana: 'Asia/Tokyo' },
  { label: 'Brisbane, Australia', iana: 'Australia/Brisbane' },
  { label: 'Sydney / Melbourne', iana: 'Australia/Sydney' },
  { label: 'New Zealand', iana: 'Pacific/Auckland' },
];

export function getTimeZoneParts(timeZone: string, date: Date): TimeZoneParts {
  const parts: Record<string, string> = {};
  new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    weekday: 'long',
  })
    .formatToParts(date)
    .forEach((part) => {
      parts[part.type] = part.value;
    });

  const rawHour = Number(parts.hour);
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: rawHour === 24 ? 0 : rawHour,
    minute: Number(parts.minute),
    second: Number(parts.second),
    weekday: parts.weekday ?? '',
  };
}

export function getOffsetMinutes(timeZone: string, date: Date): number {
  const p = getTimeZoneParts(timeZone, date);
  const utcMs = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  const truncatedMs = Math.floor(date.getTime() / 1000) * 1000;
  return Math.round((utcMs - truncatedMs) / 60000);
}

export function formatUtcOffset(offsetMinutes: number): string {
  const sign = offsetMinutes < 0 ? '-' : '+';
  const abs = Math.abs(offsetMinutes);
  const hours = Math.floor(abs / 60);
  const minutes = abs % 60;
  return `UTC${sign}${hours}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`;
}

export function zonedWallTimeToUtc(
  timeZone: string,
  year: number,
  monthIndex: number,
  day: number,
  hour: number,
  minute = 0
): Date {
  const wallUtc = Date.UTC(year, monthIndex, day, hour, minute, 0);
  const firstOffset = getOffsetMinutes(timeZone, new Date(wallUtc));
  const firstGuess = wallUtc - firstOffset * 60000;
  const refinedOffset = getOffsetMinutes(timeZone, new Date(firstGuess));
  return new Date(wallUtc - refinedOffset * 60000);
}

function formatInManila(date: Date, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: MANILA_TZ,
    ...options,
  }).format(date);
}

export function convertWorkHoursToManila(
  clientTimeZone: string,
  referenceDate: Date = new Date()
): WorkHoursConversion {
  const p = getTimeZoneParts(clientTimeZone, referenceDate);
  const monthIndex = p.month - 1;
  const startUtc = zonedWallTimeToUtc(clientTimeZone, p.year, monthIndex, p.day, 9, 0);
  const endUtc = zonedWallTimeToUtc(clientTimeZone, p.year, monthIndex, p.day, 17, 0);

  const timeOpts: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' };
  const weekdayOpts: Intl.DateTimeFormatOptions = { weekday: 'long' };

  const startDay = formatInManila(startUtc, weekdayOpts);
  const endDay = formatInManila(endUtc, weekdayOpts);
  const startTime = formatInManila(startUtc, timeOpts);
  const endTime = formatInManila(endUtc, timeOpts);

  const manilaRange =
    startDay === endDay
      ? `${startDay}, ${startTime} – ${endTime}`
      : `${startDay}, ${startTime} – ${endDay}, ${endTime}`;

  return {
    clientRange: `${p.weekday}, 9:00 AM – 5:00 PM`,
    manilaRange,
    clientOffsetMinutes: getOffsetMinutes(clientTimeZone, referenceDate),
  };
}

export function getSortedTimeZones(referenceDate: Date = new Date()) {
  return TIME_ZONES.map((z) => {
    const offset = getOffsetMinutes(z.iana, referenceDate);
    return {
      ...z,
      offset,
      optionText: `${z.label} (${formatUtcOffset(offset)})`,
    };
  }).sort((a, b) => a.offset - b.offset);
}
