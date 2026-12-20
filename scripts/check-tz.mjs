import assert from 'node:assert/strict';
import {
  TIME_ZONES,
  convertWorkHoursToManila,
  formatUtcOffset,
  getOffsetMinutes,
  getSortedTimeZones,
} from '../src/scripts/tz-core.ts';

// Fixed reference dates covering Standard Time (winter) & DST (summer)
const WINTER_WED = new Date('2026-01-14T12:00:00Z'); // Wed Jan 14 2026
const SUMMER_WED = new Date('2026-07-15T12:00:00Z'); // Wed Jul 15 2026
// US DST spring-forward day at 08:30 UTC (00:30 PST before 2 AM jump to PDT)
const US_SPRING_FORWARD = new Date('2026-03-08T08:30:00Z'); // Sun Mar 8 2026

const cases = [
  // America/Los_Angeles: PST (UTC-8, +16h to Manila) vs PDT (UTC-7, +15h to Manila)
  {
    name: 'Los Angeles (Winter PST -> Manila)',
    zone: 'America/Los_Angeles',
    date: WINTER_WED,
    expectedOffset: -480,
    expectedOffsetLabel: 'UTC-8',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Thursday, 1:00 AM – 9:00 AM',
  },
  {
    name: 'Los Angeles (Summer PDT -> Manila)',
    zone: 'America/Los_Angeles',
    date: SUMMER_WED,
    expectedOffset: -420,
    expectedOffsetLabel: 'UTC-7',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Thursday, 12:00 AM – 8:00 AM',
  },
  {
    name: 'Los Angeles (DST Spring-Forward day 9AM-5PM is PDT)',
    zone: 'America/Los_Angeles',
    date: US_SPRING_FORWARD,
    expectedOffset: -480, // at 00:30 PST reference instant
    expectedOffsetLabel: 'UTC-8',
    expectedClient: 'Sunday, 9:00 AM – 5:00 PM',
    expectedManila: 'Monday, 12:00 AM – 8:00 AM',
  },
  // America/New_York: EST (UTC-5, +13h) vs EDT (UTC-4, +12h)
  {
    name: 'New York (Winter EST -> Manila)',
    zone: 'America/New_York',
    date: WINTER_WED,
    expectedOffset: -300,
    expectedOffsetLabel: 'UTC-5',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Wednesday, 10:00 PM – Thursday, 6:00 AM',
  },
  {
    name: 'New York (Summer EDT -> Manila)',
    zone: 'America/New_York',
    date: SUMMER_WED,
    expectedOffset: -240,
    expectedOffsetLabel: 'UTC-4',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Wednesday, 9:00 PM – Thursday, 5:00 AM',
  },
  // Europe/London: GMT (UTC+0, +8h) vs BST (UTC+1, +7h)
  {
    name: 'London (Winter GMT -> Manila)',
    zone: 'Europe/London',
    date: WINTER_WED,
    expectedOffset: 0,
    expectedOffsetLabel: 'UTC+0',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Wednesday, 5:00 PM – Thursday, 1:00 AM',
  },
  {
    name: 'London (Summer BST -> Manila)',
    zone: 'Europe/London',
    date: SUMMER_WED,
    expectedOffset: 60,
    expectedOffsetLabel: 'UTC+1',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Wednesday, 4:00 PM – Thursday, 12:00 AM',
  },
  // Australia/Sydney: AEDT (UTC+11 in Jan, -3h to Manila) vs AEST (UTC+10 in Jul, -2h to Manila)
  {
    name: 'Sydney (Jan AEDT -> Manila)',
    zone: 'Australia/Sydney',
    date: WINTER_WED,
    expectedOffset: 660,
    expectedOffsetLabel: 'UTC+11',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Wednesday, 6:00 AM – 2:00 PM',
  },
  {
    name: 'Sydney (Jul AEST -> Manila)',
    zone: 'Australia/Sydney',
    date: SUMMER_WED,
    expectedOffset: 600,
    expectedOffsetLabel: 'UTC+10',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Wednesday, 7:00 AM – 3:00 PM',
  },
  // Asia/Kolkata: IST (UTC+5:30 year-round, +2h30m to Manila)
  {
    name: 'India IST (Half-hour offset -> Manila)',
    zone: 'Asia/Kolkata',
    date: WINTER_WED,
    expectedOffset: 330,
    expectedOffsetLabel: 'UTC+5:30',
    expectedClient: 'Wednesday, 9:00 AM – 5:00 PM',
    expectedManila: 'Wednesday, 11:30 AM – 7:30 PM',
  },
];

let passed = 0;
for (const tc of cases) {
  const offset = getOffsetMinutes(tc.zone, tc.date);
  assert.equal(offset, tc.expectedOffset, `${tc.name}: offset mismatch`);
  assert.equal(formatUtcOffset(offset), tc.expectedOffsetLabel, `${tc.name}: UTC label mismatch`);

  const conv = convertWorkHoursToManila(tc.zone, tc.date);
  assert.equal(conv.clientRange, tc.expectedClient, `${tc.name}: clientRange mismatch`);
  assert.equal(conv.manilaRange, tc.expectedManila, `${tc.name}: manilaRange mismatch`);
  passed++;
  console.log(`PASS [${tc.name}] -> ${conv.manilaRange} (${tc.expectedOffsetLabel})`);
}

// Sanity check all 22 configured time zones sort monotonically by offset and format without throwing
const sorted = getSortedTimeZones(SUMMER_WED);
assert.equal(sorted.length, TIME_ZONES.length);
for (let i = 1; i < sorted.length; i++) {
  assert.ok(sorted[i - 1].offset <= sorted[i].offset, 'Zones must be sorted by UTC offset');
}
for (const z of TIME_ZONES) {
  const res = convertWorkHoursToManila(z.iana, SUMMER_WED);
  assert.ok(res.clientRange.includes('9:00 AM – 5:00 PM'), `Unexpected clientRange for ${z.iana}`);
  assert.ok(res.manilaRange.length > 0, `Empty manilaRange for ${z.iana}`);
}

console.log(`\nAll ${passed} DST/offset assertions + ${TIME_ZONES.length} zone checks passed.`);
