// Valid and invalid moon phase, season, and holiday queries, for the matchMedia() tests (parsing.html) and the style
// sheet tests (media-rules.html). Each list tests one rule of the grammar or of a feature or function. Load after
// support/holidays.js.
'use strict';

const VALID_QUERIES = {
  'names, white space, comments, and escapes': [
    '(MOON-PHASE: FULL-MOON)',
    '(Moon-Phase)',
    '(  season  :  winter  )',
    '(season:winter)',
    '(SEASON: Autumn)',
    '(/**/season/**/:/**/winter/**/)',
    '(se\\61son: wint\\65r)',
    '(moon-ph\\61 se: full\\-moon)',
    'HOLIDAY(christmas)',
    'holiday(  us  ,  thanksgiving  )',
    'holiday(us,thanksgiving)',
    'holiday(/**/us/**/,/**/thanksgiving/**/)',
    'holiday(\\75s, christm\\61s)',
    'holi\\64 ay(christmas)',
  ],
  'every entry of the holiday registry': REGISTRY.map(([name, region]) => call(region, name)),
  'regions with no entries': [
    // Any two ASCII letters are a region, assigned or not.
    'holiday(zz, christmas)', 'holiday(QX, christmas)', 'holiday(jp, new-years-day)', 'holiday(uk, easter)',
  ],
  'in conditions': [
    'not (moon-phase: new-moon)', 'not (season: winter)', '(holiday(christmas))', 'not (holiday(christmas))',
    '(moon-phase) and (season) and holiday(easter)',
    'holiday(easter) or holiday(orthodox-easter)',
    '(not holiday(easter)) and (min-width: 0px)',
    'calendar(chinese, (moon-phase: new-moon))',
    'calendar(hebrew, holiday(us, thanksgiving))',
    'calendar(hebrew, (month: M03) and holiday(hanukkah))',
  ],
};

const INVALID_QUERIES = {
  'moon-phase values': [
    '(moon-phase: full moon)', '(moon-phase: full)', '(moon-phase: "full-moon")', '(moon-phase:)', '(moon-phase: 0.5)',
    '(moon-phase: full-moon new-moon)', '(moon-phase: full-moon, new-moon)', '(moon-phase: full-moon / new-moon)',
    '(moon-phase: third-quarter)', '(moon-phase: quarter-moon)', '(moon-phase: gibbous)', '(moon-phase: none)',
    '(moon-phase: winter)',
  ],
  'season values': [
    '(season: "winter")', '(season:)', '(season: 4)', '(season: winter spring)', '(season: winter, spring)',
    '(season: northern)', '(season: dry)', '(season: autumnal)', '(season: full-moon)',
  ],
  'moon-phase and season as range features': [
    '(max-moon-phase: full-moon)', '(min-moon-phase)', '(moon-phase = full-moon)', '(full-moon = moon-phase)',
    '(moon-phase < full-moon)', '(new-moon <= moon-phase <= full-moon)',
    '(min-season: spring)', '(max-season)', '(season = winter)', '(winter = season)', '(season >= summer)',
    '(spring <= season <= autumn)',
  ],
  'holiday() syntax': [
    'holiday(us christmas)', 'holiday(us,)', 'holiday(,christmas)', 'holiday(,)', 'holiday(us,, christmas)',
    'holiday(us / christmas)', 'holiday(us; christmas)', 'holiday(us, "christmas")', 'holiday("us", christmas)',
    'holiday(1, christmas)', 'holiday(us, 1)', 'holiday(us, (christmas))', 'holiday((christmas))',
    'holiday((date = "--12-25"))', 'holiday(us, christmas easter)', 'holiday(easter, christmas, new-years-eve)',
    'holiday (christmas)', '(holiday(christmas) easter)', '(holiday: christmas)', '(holiday)',
  ],
  'holiday() regions': [
    'holiday(u, christmas)', 'holiday(en-us, christmas)', 'holiday(us-ca, christmas)', 'holiday(u_, christmas)',
    'holiday(-u, christmas)', 'holiday(--, christmas)', 'holiday(u\\31 , christmas)', 'holiday(éé, christmas)',
    // U+212A KELVIN SIGN and U+017F LATIN SMALL LETTER LONG S lowercase or uppercase to k and S, but aren't ASCII.
    'holiday(u\u017f, christmas)', 'holiday(\u212ag, christmas)',
  ],
  'holiday() names': [
    'holiday(xmas)', 'holiday(christmas-day)', 'holiday(christmas_eve)', 'holiday(us)', 'holiday(christmas, us)',
    'holiday(us, us-thanksgiving)', 'holiday(chri\u017ftmas)', 'holiday(hanu\u212akah)', 'holiday(diwali)',
    'holiday(mx, día-de-muertos)', 'calendar(klingon, holiday(christmas))',
  ],
};

// A valid query with what an invalid one uses, to show that the user agent has the feature or the function.
function valid_counterpart(query) {
  if (/holiday/i.test(query)) return 'holiday(christmas)';
  return /season/i.test(query) ? '(season: winter)' : '(moon-phase: full-moon)';
}
