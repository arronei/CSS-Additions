// The holiday registry (#holiday-registry), for the holiday() tests and the native demo. Needs Temporal.
//
// The rules below give the published dates for every year from 2020 to 2060: they were compared with the Easter dates
// of python-dateutil, the Hebrew dates of convertdate, the Chinese ones of lunardate, and the United States holidays of
// the holidays package.
'use strict';

// The algorithms in the spec, with integer division and non-negative remainders.
const div = (a, b) => Math.floor(a / b);
const mod = (a, b) => ((a % b) + b) % b;

function gregorianEaster(Y) {
  const a = mod(Y, 19), b = div(Y, 100), c = mod(Y, 100);
  const d = div(b, 4), e = mod(b, 4), f = div(b + 8, 25), g = div(b - f + 1, 3);
  const h = mod(19 * a + b - d - g + 15, 30);
  const i = div(c, 4), k = mod(c, 4);
  const l = mod(32 + 2 * e + 2 * i - h - k, 7);
  const m = div(a + 11 * h + 22 * l, 451);
  const n = h + l - 7 * m + 114;
  return Temporal.PlainDate.from({ year: Y, month: div(n, 31), day: mod(n, 31) + 1 });
}

function orthodoxEaster(Y) {
  const a = mod(Y, 4), b = mod(Y, 7), c = mod(Y, 19);
  const d = mod(19 * c + 15, 30);
  const e = mod(2 * a + 4 * b - d + 34, 7);
  const n = d + e + 114;
  const julian = Temporal.PlainDate.from({ year: Y, month: div(n, 31), day: mod(n, 31) + 1 });
  return julian.add({ days: div(Y, 100) - div(Y, 400) - 2 });
}

const on = (month, day) => (date) => date.month === month && date.day === day;
const inCalendar = (calendar, rule) => (date) => rule(date.withCalendar(calendar));
const nthWeekday = (month, weekday, first, last) => (date) =>
  date.month === month && date.dayOfWeek === weekday && date.day >= first && date.day <= last;
const easterPlus = (days) => (date) => date.equals(gregorianEaster(date.year).add({ days }));

// [name, region, rule]. The rule is true for the dates of the holiday.
const REGISTRY = [
  ['new-years-day', '', on(1, 1)],
  ['valentines-day', '', on(2, 14)],
  ['halloween', '', on(10, 31)],
  ['christmas-eve', '', on(12, 24)],
  ['christmas', '', on(12, 25)],
  ['new-years-eve', '', on(12, 31)],
  ['easter', '', easterPlus(0)],
  ['good-friday', '', easterPlus(-2)],
  ['orthodox-easter', '', (date) => date.equals(orthodoxEaster(date.year))],
  ['lunar-new-year', '', inCalendar('chinese', (c) => c.monthCode === 'M01' && c.day === 1)],
  ['mid-autumn-festival', '', inCalendar('chinese', (c) => c.monthCode === 'M08' && c.day === 15)],
  ['rosh-hashanah', '', inCalendar('hebrew', (c) => c.monthCode === 'M01' && c.day <= 2)],
  ['yom-kippur', '', inCalendar('hebrew', (c) => c.monthCode === 'M01' && c.day === 10)],
  ['passover', '', inCalendar('hebrew', (c) => c.monthCode === 'M07' && c.day >= 15 && c.day <= 22)],
  ['passover', 'il', inCalendar('hebrew', (c) => c.monthCode === 'M07' && c.day >= 15 && c.day <= 21)],
  ['hanukkah', '', (date) => [0, 1, 2, 3, 4, 5, 6, 7].some((k) => {
    const c = date.subtract({ days: k }).withCalendar('hebrew');
    return c.monthCode === 'M03' && c.day === 25;
  })],
  ['thanksgiving', 'us', nthWeekday(11, 4, 22, 28)],
  ['independence-day', 'us', on(7, 4)],
  ['memorial-day', 'us', nthWeekday(5, 1, 25, 31)],
  ['labor-day', 'us', nthWeekday(9, 1, 1, 7)],
  ['mothers-day', 'us', nthWeekday(5, 7, 8, 14)],
  ['fathers-day', 'us', nthWeekday(6, 7, 15, 21)],
  ['thanksgiving', 'ca', nthWeekday(10, 1, 8, 14)],
  ['canada-day', 'ca', on(7, 1)],
  ['mothers-day', 'gb', easterPlus(-21)],
  ['dia-de-muertos', 'mx', (date) => date.month === 11 && (date.day === 1 || date.day === 2)],
];

// The media conditions that the registry gives as rules, by "region:name". The other entries are described in words.
const CONDITIONS = {
  ':new-years-day': '(date = "--01-01")',
  ':valentines-day': '(date = "--02-14")',
  ':halloween': '(date = "--10-31")',
  ':christmas-eve': '(date = "--12-24")',
  ':christmas': '(date = "--12-25")',
  ':new-years-eve': '(date = "--12-31")',
  ':lunar-new-year': 'calendar(chinese, (month: M01) and (day = 1))',
  ':mid-autumn-festival': 'calendar(chinese, (month: M08) and (day = 15))',
  ':rosh-hashanah': 'calendar(hebrew, (month: M01) and (day <= 2))',
  ':yom-kippur': 'calendar(hebrew, (month: M01) and (day = 10))',
  ':passover': 'calendar(hebrew, (month: M07) and (15 <= day <= 22))',
  'il:passover': 'calendar(hebrew, (month: M07) and (15 <= day <= 21))',
  'us:thanksgiving': '(month: 11) and (weekday: thursday) and (22 <= day <= 28)',
  'us:independence-day': '(date = "--07-04")',
  'us:memorial-day': '(month: 5) and (weekday: monday) and (day >= 25)',
  'us:labor-day': '(month: 9) and (weekday: monday) and (day <= 7)',
  'us:mothers-day': '(month: 5) and (weekday: sunday) and (8 <= day <= 14)',
  'us:fathers-day': '(month: 6) and (weekday: sunday) and (15 <= day <= 21)',
  'ca:thanksgiving': '(month: 10) and (weekday: monday) and (8 <= day <= 14)',
  'ca:canada-day': '(date = "--07-01")',
  'mx:dia-de-muertos': '("--11-01" <= date <= "--11-02")',
};

const call = (region, name) => `holiday(${region ? `${region}, ` : ''}${name})`;
const rule = (name, region) => REGISTRY.find(([n, r]) => n === name && r === region)[2];
