// Polyfill for Moon Phase, Season, and Holiday Media Queries:
// https://arronei.github.io/CSS-Additions/astronomy-holiday-media-queries/spec/
//
// Adds moon-phase, season, and holiday() to the Date and Time Media Queries polyfill, which does the rewriting of
// @media rules. Load date-media-queries.js first:
//   <script src="../../date-media-queries/polyfill/date-media-queries.js"></script>
//   <script src="astronomy-holiday-media-queries.js"></script>
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  if (!window.DateMediaQueries?.extend) {
    console.warn('astronomy-holiday-media-queries: load date-media-queries.js first. The polyfill does nothing.');
    return;
  }
  if (matchMedia('(moon-phase)').matches) return; // Supported natively.

  const PHASES = ['new-moon', 'first-quarter', 'full-moon', 'last-quarter'];
  const BETWEEN = ['waxing-crescent', 'waxing-gibbous', 'waning-gibbous', 'waning-crescent'];
  const SEASONS = ['winter', 'spring', 'summer', 'autumn'];
  let TRUE;
  let FALSE;
  let UNKNOWN;
  let substitute;

  // TODO: arronei: generated once from tzdb 2026d (zone.tab, zone1970.tab, backward), latitude < 0. Regenerate if zones
  // are added. Legacy links that the database points at a southern zone but that are northern were removed by hand.
  const SOUTH = new Set(`
    Africa/Blantyre Africa/Brazzaville Africa/Bujumbura Africa/Dar_es_Salaam Africa/Gaborone Africa/Harare
    Africa/Johannesburg Africa/Kigali Africa/Kinshasa Africa/Luanda Africa/Lubumbashi Africa/Lusaka
    Africa/Maputo Africa/Maseru Africa/Mbabane Africa/Nairobi Africa/Windhoek America/Araguaina
    America/Argentina/Buenos_Aires America/Argentina/Catamarca America/Argentina/ComodRivadavia
    America/Argentina/Cordoba America/Argentina/Jujuy America/Argentina/La_Rioja America/Argentina/Mendoza
    America/Argentina/Rio_Gallegos America/Argentina/Salta America/Argentina/San_Juan America/Argentina/San_Luis
    America/Argentina/Tucuman America/Argentina/Ushuaia America/Asuncion America/Bahia America/Belem
    America/Buenos_Aires America/Campo_Grande America/Catamarca America/Cordoba America/Coyhaique America/Cuiaba
    America/Eirunepe America/Fortaleza America/Guayaquil America/Jujuy America/La_Paz America/Lima
    America/Maceio America/Manaus America/Mendoza America/Montevideo America/Noronha America/Porto_Acre
    America/Porto_Velho America/Punta_Arenas America/Recife America/Rio_Branco America/Rosario America/Santarem
    America/Santiago America/Sao_Paulo Antarctica/Casey Antarctica/Davis Antarctica/DumontDUrville
    Antarctica/Macquarie Antarctica/Mawson Antarctica/McMurdo Antarctica/Palmer Antarctica/Rothera
    Antarctica/South_Pole Antarctica/Syowa Antarctica/Troll Antarctica/Vostok Asia/Dili Asia/Jakarta
    Asia/Jayapura Asia/Makassar Asia/Pontianak Asia/Ujung_Pandang Atlantic/South_Georgia Atlantic/St_Helena
    Atlantic/Stanley Australia/ACT Australia/Adelaide Australia/Brisbane Australia/Broken_Hill
    Australia/Canberra Australia/Currie Australia/Darwin Australia/Eucla Australia/Hobart Australia/LHI
    Australia/Lindeman Australia/Lord_Howe Australia/Melbourne Australia/NSW Australia/North Australia/Perth
    Australia/Queensland Australia/South Australia/Sydney Australia/Tasmania Australia/Victoria Australia/West
    Australia/Yancowinna Brazil/Acre Brazil/DeNoronha Brazil/East Brazil/West Chile/Continental
    Chile/EasterIsland Indian/Antananarivo Indian/Chagos Indian/Christmas Indian/Cocos Indian/Comoro
    Indian/Kerguelen Indian/Mahe Indian/Mauritius Indian/Mayotte Indian/Reunion NZ NZ-CHAT Pacific/Apia
    Pacific/Auckland Pacific/Bougainville Pacific/Chatham Pacific/Easter Pacific/Efate Pacific/Enderbury
    Pacific/Fakaofo Pacific/Fiji Pacific/Funafuti Pacific/Galapagos Pacific/Gambier Pacific/Guadalcanal
    Pacific/Kanton Pacific/Marquesas Pacific/Nauru Pacific/Niue Pacific/Norfolk Pacific/Noumea Pacific/Pago_Pago
    Pacific/Pitcairn Pacific/Port_Moresby Pacific/Rarotonga Pacific/Samoa Pacific/Tahiti Pacific/Tongatapu
    Pacific/Wallis US/Samoa`.split(/\s+/));

  // 4.2 Holiday registry. A string is a media condition; a function tests a Temporal.PlainDate.
  const HOLIDAYS = {
    ':new-years-day': '(date = "--01-01")',
    ':valentines-day': '(date = "--02-14")',
    ':halloween': '(date = "--10-31")',
    ':christmas-eve': '(date = "--12-24")',
    ':christmas': '(date = "--12-25")',
    ':new-years-eve': '(date = "--12-31")',
    ':easter': (d) => d.equals(easter(d.year)),
    ':good-friday': (d) => d.equals(easter(d.year).subtract({ days: 2 })),
    ':orthodox-easter': (d) => d.equals(orthodoxEaster(d.year)),
    ':lunar-new-year': 'calendar(chinese, (month: M01) and (day = 1))',
    ':mid-autumn-festival': 'calendar(chinese, (month: M08) and (day = 15))',
    ':rosh-hashanah': 'calendar(hebrew, (month: M01) and (day <= 2))',
    ':yom-kippur': 'calendar(hebrew, (month: M01) and (day = 10))',
    ':passover': 'calendar(hebrew, (month: M07) and (15 <= day <= 22))',
    'il:passover': 'calendar(hebrew, (month: M07) and (15 <= day <= 21))',
    ':hanukkah': (d) => [0, 1, 2, 3, 4, 5, 6, 7].some((i) => {
      const hebrew = d.subtract({ days: i }).withCalendar('hebrew');
      return hebrew.monthCode === 'M03' && hebrew.day === 25;
    }),
    'us:thanksgiving': '(month: 11) and (weekday: thursday) and (22 <= day <= 28)',
    'us:independence-day': '(date = "--07-04")',
    'us:memorial-day': '(month: 5) and (weekday: monday) and (day >= 25)',
    'us:labor-day': '(month: 9) and (weekday: monday) and (day <= 7)',
    'us:mothers-day': '(month: 5) and (weekday: sunday) and (8 <= day <= 14)',
    'us:fathers-day': '(month: 6) and (weekday: sunday) and (15 <= day <= 21)',
    'ca:thanksgiving': '(month: 10) and (weekday: monday) and (8 <= day <= 14)',
    'ca:canada-day': '(date = "--07-01")',
    'gb:mothers-day': (d) => d.equals(easter(d.year).subtract({ days: 21 })),
    'mx:dia-de-muertos': '("--11-01" <= date <= "--11-02")',
  };

  // 4.1 holiday([region,] name)
  function holidayFunction(args, now) {
    const match = /^\s*(?:([\w-]+)\s*,\s*)?([\w-]+)\s*$/.exec(args);
    if (!match) return UNKNOWN;
    const region = (match[1] ?? '').toLowerCase();
    if (match[1] !== undefined && !/^[a-z]{2}$/.test(region)) return UNKNOWN;
    const name = match[2].toLowerCase();
    const rule = HOLIDAYS[`${region}:${name}`] ?? HOLIDAYS[`:${name}`];
    if (!rule) return UNKNOWN;
    if (typeof rule === 'function') return rule(now.toPlainDate()) ? TRUE : FALSE;
    const condition = substitute(rule, 'iso8601', now);
    if (condition.includes(UNKNOWN)) return UNKNOWN;
    return matchMedia(condition).matches ? TRUE : FALSE;
  }

  // Astronomy, from Meeus, Astronomical Algorithms, 2nd edition.

  const RAD = Math.PI / 180;
  // TODO: arronei: a fixed Delta T (TT - UT) for the 2020s. It drifts by about a second a year, well inside the spec's
  // one-minute tolerance for decades. Use a Delta T table if the polyfill needs to be right for other centuries.
  const DELTA_T_MS = 69000;
  const fromJDE = (jde) => Temporal.Instant.fromEpochMilliseconds(Math.round((jde - 2440587.5) * 864e5) - DELTA_T_MS);
  const localDate = (instant, now) => instant.toZonedDateTimeISO(now.timeZoneId).toPlainDate();

  // Chapter 49. k is an integer for a new moon, plus 0.25, 0.5, or 0.75 for the other principal phases.
  function phaseJDE(k) {
    const T = k / 1236.85;
    const E = 1 - 0.002516 * T - 0.0000074 * T * T;
    const M = (2.5534 + 29.1053567 * k - 0.0000014 * T ** 2 - 0.00000011 * T ** 3) * RAD;
    const m = (201.5643 + 385.81693528 * k + 0.0107582 * T ** 2 + 0.00001238 * T ** 3 - 0.000000058 * T ** 4) * RAD;
    const F = (160.7108 + 390.67050284 * k - 0.0016118 * T ** 2 - 0.00000227 * T ** 3 + 0.000000011 * T ** 4) * RAD;
    const O = (124.7746 - 1.56375588 * k + 0.0020672 * T ** 2 + 0.00000215 * T ** 3) * RAD;
    const { sin, cos } = Math;
    const quarter = (((k % 1) + 1) % 1) * 4;
    let jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T ** 2 - 0.00000015 * T ** 3 + 0.00000000073 * T ** 4;
    if (quarter === 0 || quarter === 2) {
      const full = quarter === 2;
      jde += (full ? -0.40614 : -0.4072) * sin(m) + (full ? 0.17302 : 0.17241) * E * sin(M)
        + (full ? 0.01614 : 0.01608) * sin(2 * m) + (full ? 0.01043 : 0.01039) * sin(2 * F)
        + (full ? 0.00734 : 0.00739) * E * sin(m - M) - (full ? 0.00515 : 0.00514) * E * sin(m + M)
        + (full ? 0.00209 : 0.00208) * E * E * sin(2 * M) - 0.00111 * sin(m - 2 * F) - 0.00057 * sin(m + 2 * F)
        + 0.00056 * E * sin(2 * m + M) - 0.00042 * sin(3 * m) + 0.00042 * E * sin(M + 2 * F)
        + 0.00038 * E * sin(M - 2 * F) - 0.00024 * E * sin(2 * m - M) - 0.00017 * sin(O) - 0.00007 * sin(m + 2 * M)
        + 0.00004 * sin(2 * m - 2 * F) + 0.00004 * sin(3 * M) + 0.00003 * sin(m + M - 2 * F)
        + 0.00003 * sin(2 * m + 2 * F) - 0.00003 * sin(m + M + 2 * F) + 0.00003 * sin(m - M + 2 * F)
        - 0.00002 * sin(m - M - 2 * F) - 0.00002 * sin(3 * m + M) + 0.00002 * sin(4 * m);
    } else {
      jde += -0.62801 * sin(m) + 0.17172 * E * sin(M) - 0.01183 * E * sin(m + M) + 0.00862 * sin(2 * m)
        + 0.00804 * sin(2 * F) + 0.00454 * E * sin(m - M) + 0.00204 * E * E * sin(2 * M) - 0.0018 * sin(m - 2 * F)
        - 0.0007 * sin(m + 2 * F) - 0.0004 * sin(3 * m) - 0.00034 * E * sin(2 * m - M) + 0.00032 * E * sin(M + 2 * F)
        + 0.00032 * E * sin(M - 2 * F) - 0.00028 * E * E * sin(m + 2 * M) + 0.00027 * E * sin(2 * m + M)
        - 0.00017 * sin(O) - 0.00005 * sin(m - M - 2 * F) + 0.00004 * sin(2 * m + 2 * F) - 0.00004 * sin(m + M + 2 * F)
        + 0.00004 * sin(m - 2 * M) + 0.00003 * sin(m + M - 2 * F) + 0.00003 * sin(3 * M) + 0.00002 * sin(2 * m - 2 * F)
        + 0.00002 * sin(m - M + 2 * F) - 0.00002 * sin(3 * m + M);
      const W = 0.00306 - 0.00038 * E * cos(M) + 0.00026 * cos(m) - 0.00002 * cos(m - M) + 0.00002 * cos(m + M)
        + 0.00002 * cos(2 * F);
      jde += quarter === 1 ? W : -W;
    }
    const planetary = [
      [299.77 + 0.107408 * k - 0.009173 * T * T, 325], [251.88 + 0.016321 * k, 165], [251.83 + 26.651886 * k, 164],
      [349.42 + 36.412478 * k, 126], [84.66 + 18.206239 * k, 110], [141.74 + 53.303771 * k, 62],
      [207.14 + 2.453732 * k, 60], [154.84 + 7.30686 * k, 56], [34.52 + 27.261239 * k, 47],
      [207.19 + 0.121824 * k, 42], [291.34 + 1.844379 * k, 40], [161.72 + 24.198154 * k, 37],
      [239.56 + 25.513099 * k, 35], [331.55 + 3.592518 * k, 23],
    ];
    for (const [angle, amount] of planetary) jde += amount * 1e-6 * sin(angle * RAD);
    return jde;
  }

  // 3.1 moon-phase
  function moonPhase(now) {
    const today = now.toPlainDate();
    const k = Math.floor((today.year + (today.dayOfYear - 1) / today.daysInYear - 2000) * 12.3685);
    let previous;
    for (let q = (k - 1) * 4; q <= (k + 2) * 4; q++) {
      const c = Temporal.PlainDate.compare(localDate(fromJDE(phaseJDE(q / 4)), now), today);
      const phase = ((q % 4) + 4) % 4;
      if (c === 0) return PHASES[phase];
      if (c < 0) previous = phase;
    }
    return BETWEEN[previous];
  }

  // Chapter 27, tables 27.B and 27.C (years 1000 to 3000). i is 0 to 3: March equinox to December solstice.
  function seasonJDE(year, i) {
    const Y = (year - 2000) / 1000;
    const [a, b, c, d, e] = [
      [2451623.80984, 365242.37404, 0.05169, -0.00411, -0.00057],
      [2451716.56767, 365241.62603, 0.00325, 0.00888, -0.0003],
      [2451810.21715, 365242.01767, -0.11575, 0.00337, 0.00078],
      [2451900.05952, 365242.74049, -0.06223, -0.00823, 0.00032],
    ][i];
    const jde0 = a + b * Y + c * Y ** 2 + d * Y ** 3 + e * Y ** 4;
    const T = (jde0 - 2451545) / 36525;
    const W = (35999.373 * T - 2.47) * RAD;
    const dL = 1 + 0.0334 * Math.cos(W) + 0.0007 * Math.cos(2 * W);
    const S = [
      [485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112],
      [156, 73.14, 45036.886], [136, 171.52, 22518.443], [77, 222.54, 65928.934], [74, 296.72, 3034.906],
      [70, 243.58, 9037.513], [58, 119.81, 33718.147], [52, 297.17, 150.678], [50, 21.02, 2281.232],
      [45, 247.54, 29929.562], [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328],
      [17, 288.79, 4562.452], [16, 198.04, 62894.029], [14, 199.76, 31436.921], [12, 95.39, 14577.848],
      [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074],
    ].reduce((sum, [A, B, C]) => sum + A * Math.cos((B + C * T) * RAD), 0);
    return jde0 + (0.00001 * S) / dL;
  }

  // 3.2 season
  function season(now) {
    const today = now.toPlainDate();
    const passed = [0, 1, 2, 3].filter((i) =>
      Temporal.PlainDate.compare(localDate(fromJDE(seasonJDE(today.year, i)), now), today) <= 0).length;
    const north = ['winter', 'spring', 'summer', 'autumn', 'winter'][passed];
    return SOUTH.has(now.timeZoneId) ? SEASONS[(SEASONS.indexOf(north) + 2) % 4] : north;
  }

  // 4.2 Easter algorithms, from chapter 8.
  function easter(year) {
    const a = year % 19, b = Math.floor(year / 100), c = year % 100;
    const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const n = h + l - 7 * m + 114;
    return Temporal.PlainDate.from({ year, month: Math.floor(n / 31), day: (n % 31) + 1 });
  }

  function orthodoxEaster(year) {
    const a = year % 4, b = year % 7, c = year % 19;
    const d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7, n = d + e + 114;
    return Temporal.PlainDate.from({ year, month: Math.floor(n / 31), day: (n % 31) + 1 })
      .add({ days: Math.floor(year / 100) - Math.floor(year / 400) - 2 });
  }

  window.DateMediaQueries.extend((core) => {
    ({ TRUE, FALSE, UNKNOWN, substitute } = core);
    return {
      features: {
        'moon-phase': (ident, now) => ([...PHASES, ...BETWEEN].includes(ident) ? moonPhase(now) === ident : undefined),
        season: (ident, now) => (SEASONS.includes(ident) ? season(now) === ident : undefined),
      },
      functions: { holiday: holidayFunction },
    };
  });
  window.AstronomyHolidayMediaQueries = { meeus: { phaseJDE, seasonJDE } };
})();
