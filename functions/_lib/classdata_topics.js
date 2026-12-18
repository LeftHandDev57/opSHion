// Topic registry for the class data API (functions/api/classdata/[[path]].js).
// One list shared by the API, a test, and (copied by the front end's classdata.js) the sims. Values are whole numbers in [min, max].
// Plan: projects/Introduction to Stats/factory/plans/classdata-ch5.md
export const TOPICS = Object.freeze({
  pulse: Object.freeze({
    id: 'pulse', min: 40, max: 140, unit: 'beats per minute',
    question: 'Your resting pulse: count the beats for 30 seconds and double it',
  }),
  height: Object.freeze({
    id: 'height', min: 120, max: 220, unit: 'cm',
    question: 'Your height',
  }),
  commute: Object.freeze({
    id: 'commute', min: 0, max: 180, unit: 'minutes',
    question: 'Minutes it takes you to get to school (one way)',
  }),
  // Chapter 6 data-set Investigates (Real/Sim redo 2026-11-13): one value per device is the student's OWN result of one round.
  // 6.1: the average of five rent cards (each put back) from the thirty cards of the Investigate (650 to 3,200 dollars).
  's61-rent5': Object.freeze({
    id: 's61-rent5', min: 650, max: 3200, unit: 'dollars',
    question: 'Draw five rent cards, putting each card back. Add the five rents and divide by 5',
  }),
  // 6.2: the eight song cards (2, 3, 3, 3, 4, 4, 4 and 9 minutes), played with repeats: one song, and the total of a run of four songs.
  's62-song': Object.freeze({
    id: 's62-song', min: 2, max: 9, unit: 'minutes',
    question: 'Play one song: draw one song card and read its length',
  }),
  's62-run4': Object.freeze({
    id: 's62-run4', min: 8, max: 36, unit: 'minutes',
    question: 'Play a run of four songs, putting each card back. Add the four lengths',
  }),
  // 7.1 (2026-11-17): the minutes a student spent getting ready this morning. The starter set is BLS ATUS t010201, ages 15 to 19.
  'ready-minutes': Object.freeze({
    id: 'ready-minutes', min: 0, max: 180, unit: 'minutes',
    question: 'Yesterday, about how many minutes did you spend washing, dressing and grooming?',
  }),
  // 7.2 (2026-11-17): the day of the month a student was born. The starter set is FiveThirtyEight's US births 2008 to 2011 (SSA), CC BY 4.0.
  'birth-day': Object.freeze({
    id: 'birth-day', min: 1, max: 31, unit: 'day of the month',
    question: 'The day of the month you were born (1 to 31)',
  }),
  // 8.1 (2026-12-02): days active 60+ minutes in the last 7 (starter: CDC 2023 national YRBS, high school students).
  'active-days': Object.freeze({
    id: 'active-days', min: 0, max: 7, unit: 'days',
    question: 'On how many of the last 7 days were you active for 60 minutes or more?',
  }),
  // 8.3 (2026-12-02): minutes spent eating and drinking yesterday (starter: BLS ATUS t110101, ages 15 to 19).
  'eating-minutes': Object.freeze({
    id: 'eating-minutes', min: 0, max: 600, unit: 'minutes',
    question: 'Yesterday, about how many minutes did you spend eating and drinking?',
  }),
});

// Tally topics (2026-11-13): a chance-process Investigate pools REAL trials. A student makes many trials, so one device sends a TALLY:
// a count for each outcome, in the order of `outcomes`. One tally per device per topic per class (re-sending replaces it).
// The id names the section and the chance-sim frame (tools/chance-sim, link flag class=1), so two sections never pool into one list:
// 3.2's bag has four tiles and 3.3's has three, so their draws are different experiments even with the same outcome labels.
// `noun` is one trial (for messages). `maxTotal` bounds one device's trials. A new frame adds its topic here (additive only).
const tally = (id, noun, outcomes, maxTotal = 10000) => Object.freeze({ id, noun, outcomes: Object.freeze(outcomes.slice()), maxTotal });
const SURVEY_CELLS = ['Outside', 'Cafeteria', 'Library'].flatMap(p => ['Ninth', 'Tenth', 'Eleventh'].map(g => `${p}, ${g}`));
export const TALLY_TOPICS = Object.freeze({
  'coin-sim': tally('coin-sim', 'simulated toss', ['Heads', 'Tails']),
  'coin-real': tally('coin-real', 'real toss', ['Heads', 'Tails']),
  's32-toss2': tally('s32-toss2', 'toss', ['HH', 'HT', 'TH', 'TT']),                          // nickel then dime
  's32-spin8': tally('s32-spin8', 'spin', ['1', '2', '3', '4', '5', '6', '7', '8']),
  's32-bag-back': tally('s32-bag-back', 'draw', ['BB', 'BO', 'OB', 'OO']),                     // four tiles, first one put back
  's32-bag-keep': tally('s32-bag-keep', 'draw', ['BB', 'BO', 'OB', 'OO']),                     // four tiles, first one kept out
  's33-toss2': tally('s33-toss2', 'toss', ['HH', 'HT', 'TH', 'TT']),
  's33-bag-keep': tally('s33-bag-keep', 'draw', ['BB', 'BO', 'OB', 'OO']),                     // three tiles, first one kept out
  's34-survey': tally('s34-survey', 'student', SURVEY_CELLS),                                  // lunch place, grade
  's41-dice2': tally('s41-dice2', 'roll', ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']),   // sum of a red and a blue die
  's42-ring': tally('s42-ring', 'toss', ['$0', '$1', '$5']),                                     // the spike the ring lands on
  's42-die': tally('s42-die', 'roll', ['1', '2', '3', '4', '5', '6']),                           // 4.2 points game: the face of one die (Real/Sim redo 2026-11-13)
  's45-clock': tally('s45-clock', 'reading', ['0 to 5', '5 to 10', '10 to 15', '15 to 20', '20 to 25', '25 to 30', '30 to 35', '35 to 40', '40 to 45', '45 to 50', '50 to 55', '55 to 60']),   // 4.5: the 5-second stretch of the dial a second-hand reading falls in
  's31-die': tally('s31-die', 'roll', ['1', '2', '3', '4', '5', '6']),                            // the face of one die (3.1, Real/Sim redo 2026-11-13)
  's63-spin8': tally('s63-spin8', 'spin', ['1', '2', '3', '4', '5', '6', '7', '8']),              // 6.3: the slice of the eight-slice spinner (Real/Sim redo 2026-11-13)
  's43-sixes3': tally('s43-sixes3', 'round', ['0', '1', '2', '3']),
  's35-cups': tally('s35-cups', 'play', ['Cup 1, red', 'Cup 1, green', 'Cup 2, red', 'Cup 2, green']),   // 3.5 (2026-11-14): a coin picks the cup, then one tile                              // 4.3 (2026-11-14): sixes in one round of three rolls of one die
  's82-pencilcheck': tally('s82-pencilcheck', 'round', ['Call', 'No call']),                   // 8.2 (2026-12-02): four blind draws, a call on four blues
  's84-locker-code': tally('s84-locker-code', 'trial', ['Match', 'No match']),                   // 8.4: a fresh practice code matches the locker code
  's85-cleanup-shuffle': tally('s85-cleanup-shuffle', 'list', ['Separated', 'Together in another order', 'Together in posted order']),   // 8.5: where the three outdoor jobs land
  's102-tray-lanes': tally('s102-tray-lanes', 'release', ['Left', 'Middle', 'Right']),
});

// Record topics (chapters 1 and 2, 2026-11-14; migration 0018; plan: projects/Introduction to Stats/factory/plans/classdata-ch12.md,
// API notes: classdata-ch12-api.md). One topic per ACTIVITY, so a class pool carries into the later section ("Reuse the pool").
// A student gives one RECORD per topic per class: several fields kept together. Every field is a number, stored as an INTEGER:
//   int      whole number in [min, max] (optional step)
//   decimal  a number with at most `places` decimal places in [min, max] (optional step); stored as value * 10^places
//   clock    minutes after midnight, a whole number in [min, max] that is a multiple of `step` (5-minute steps)
//   choice   the index of one of `options` (0, 1, ...); `ordered` says whether the options have an order (ordinal) or not
// No free text anywhere. The API speaks DISPLAY units (5.83 seconds, 4.3 m, 405 minutes after midnight, option index); storage is integer.
// `key` is where a field is stored: `<topic>.<field>` unless given. trip.minutes is stored under `commute`, so the chapter 5 commute
// pool and the 2.4/2.5 minutes are ONE list (a 5.2 value shows in 2.5 and the other way round).
// `linked` topics may be read as whole records by students (GET /records); the rest are read one field at a time (GET /values), so a
// small class's answers cannot be matched up into one student's. `randomize`: the server puts each new record in group A or B, in blocks
// of two arrivals per class code (POST /assign); fields with `afterAssign` are accepted only once the record has its group.
// A field's `question` heads the entry when a page asks for that field alone (2.5 asks only for the minutes).
// `sections` lists the sections that read the topic, in order: a later section shows "your class's data from Section X".
const field = f => Object.freeze({ ...f, ...(f.options ? { options: Object.freeze(f.options.slice()) } : {}) });
const recordTopic = t => Object.freeze({
  ...t,
  sections: Object.freeze(t.sections.slice()),
  fields: Object.freeze(t.fields.map(field)),
  ...(t.randomize ? { randomize: Object.freeze({ groups: Object.freeze(t.randomize.groups.map(g => Object.freeze({ ...g }))) }) } : {}),
});
const regressionCardTopic = (id, section, options) => recordTopic({
  id, sections: [section], noun: 'card draw', linked: true, requireAll: true,
  question: 'Record one physical draw for your class',
  fields: [{ id: 'card', kind: 'choice', label: 'Card ID', options, ordered: false }],
});
export const RECORD_TOPICS = Object.freeze({
  alphabet: recordTopic({
    id: 'alphabet', sections: ['1.2', '2.2'], noun: 'alphabet run',
    question: 'Say the alphabet: one partner says A to Z as fast as they can while the other times it',
    fields: [
      { id: 'how', kind: 'choice', label: 'How you did it', options: ['spoke it', 'sang it'], ordered: false },
      { id: 'tries', kind: 'int', label: 'Tries until a run with no slip (stop at 5)', unit: 'tries', min: 1, max: 5 },
      { id: 'seconds', kind: 'decimal', places: 2, label: 'Seconds for the clean run, as the stopwatch shows them', unit: 'seconds', min: 1, max: 60 },
    ],
  }),
  sleep: recordTopic({
    id: 'sleep', sections: ['1.3', '2.6'], noun: 'school-day sleep',
    question: 'Your school-day sleep',
    fields: [
      { id: 'wakes', kind: 'choice', label: 'What wakes you on a school day', options: ['phone alarm', 'other alarm', 'a person', 'on my own'], ordered: false },
      { id: 'sleepy', kind: 'choice', label: 'How often you are very sleepy on a school day', options: ['never', 'rarely', 'sometimes', 'often', 'almost always'], ordered: true },
      { id: 'wake', kind: 'clock', label: 'Wake time on a school day', unit: 'time', min: 0, max: 1435, step: 5 },
      { id: 'hours', kind: 'decimal', places: 1, step: 0.5, label: 'Hours of sleep on a school night, to the nearest half hour', unit: 'hours', min: 0, max: 16 },
      { id: 'weekend', kind: 'clock', label: 'Wake time on a weekend day', unit: 'time', min: 0, max: 1435, step: 5 },
    ],
  }),
  anchor: recordTopic({
    id: 'anchor', sections: ['1.4'], noun: 'guess', linked: true,
    question: 'A guess after a number',
    randomize: { groups: [
      { id: 'A', prompt: 'Is San Francisco to New York City more or less than 1,500 miles?' },
      { id: 'B', prompt: 'Is San Francisco to New York City more or less than 6,000 miles?' },
    ] },
    fields: [
      { id: 'trip', kind: 'choice', label: 'Have you traveled between the East and West Coasts?', options: ['no', 'yes'], ordered: false },
      { id: 'guess', kind: 'int', label: 'Your guess: how many miles is it from San Francisco to New York City?', unit: 'miles', min: 0, max: 20000, afterAssign: true },
    ],
  }),
  planes: recordTopic({
    id: 'planes', sections: ['2.1', '2.3'], noun: 'plane throw',
    question: 'One paper plane each: how far it flew from the line, to the nearest 0.1 m',
    fields: [
      { id: 'metres', kind: 'decimal', places: 1, label: 'How far your plane flew', unit: 'm', min: 0, max: 60 },
    ],
  }),
  trip: recordTopic({
    id: 'trip', sections: ['2.4', '2.5'], noun: 'trip to school', linked: true,
    question: 'How you got to school today and how long it took',
    fields: [
      { id: 'way', kind: 'choice', label: 'How you got to school today', options: ['car', 'bus or train', 'walk or bike', 'other'], ordered: false },
      { id: 'minutes', kind: 'int', label: 'Minutes it took (one way)', unit: 'minutes', min: 0, max: 180, key: 'commute',
        question: 'Your trip to school today: how many minutes it took, one way' },
    ],
  }),
  // 7.3 (2026-11-17): one yes/no answer per student. The starter is ACS 2024 NH, enrolled students aged 16 to 25 (469 of 901 worked).
  paidwork: recordTopic({
    id: 'paidwork', sections: ['7.3'], noun: 'paid work last week',
    question: 'Did you do any work for pay last week, even for one hour?',
    fields: [
      { id: 'worked', kind: 'choice', label: 'Your answer', options: ['no', 'yes'], ordered: false },
    ],
  }),
  // Chapter 9 (2026-12-07, bookSHelf run c9a1): two-group Investigates. 9.1-9.3 randomize each arrival into one of two groups
  // and take the answer after assignment; 9.4 is one paired deal, both scores in one record (requireAll).
  's91-tv-weekend': recordTopic({
    id: 's91-tv-weekend', sections: ['9.1'], noun: 'viewing answer', linked: true,
    question: 'How much time did you spend watching TV or movies?',
    randomize: { groups: [
      { id: 'Saturday', prompt: 'Think about the most recent Saturday.' },
      { id: 'Sunday', prompt: 'Think about the most recent Sunday.' },
    ] },
    fields: [
      { id: 'minutes', kind: 'int', label: 'Minutes watching TV or movies as your main activity', unit: 'minutes', min: 0, max: 1440, afterAssign: true },
    ],
  }),
  's92-kit-orders': recordTopic({
    id: 's92-kit-orders', sections: ['9.2'], noun: 'kit order', linked: true,
    question: 'Draw one order slip from your assigned kit',
    randomize: { groups: [
      { id: 'Short', prompt: 'Draw one Short slip: 4, 6, 8, 10, or 12 blocks. Return it after drawing.' },
      { id: 'Long', prompt: 'Draw one Long slip: 3, 7, 11, 15, or 19 blocks. Return it after drawing.' },
    ] },
    fields: [
      { id: 'blocks', kind: 'int', label: 'Blocks on your order slip', unit: 'blocks', min: 3, max: 19, afterAssign: true },
    ],
  }),
  's93-clip-ramp': recordTopic({
    id: 's93-clip-ramp', sections: ['9.3'], noun: 'clip landing', linked: true,
    question: 'How did the binder clip land?',
    randomize: { groups: [
      { id: 'Smooth', prompt: 'Slide your clip down the smooth surface.' },
      { id: 'Rough', prompt: 'Slide your clip down the rough surface.' },
    ] },
    fields: [
      { id: 'result', kind: 'choice', label: 'Your landing', options: ['Lay flat', 'Stood'], ordered: false, afterAssign: true },
    ],
  }),
  's94-card-trade': recordTopic({
    id: 's94-card-trade', sections: ['9.4'], noun: 'card deal', linked: true, requireAll: true,
    question: 'Enter both scores from one card deal',
    fields: [
      { id: 'first', kind: 'int', label: 'First score', unit: 'points', min: 2, max: 26 },
      { id: 'second', kind: 'int', label: 'New score', unit: 'points', min: 2, max: 26 },
    ],
  }),

  // Introductory Statistics Chapter 10 Investigate activities.
  's101-sticker-rounds': recordTopic({
    id: 's101-sticker-rounds', sections: ['10.1'], noun: 'pair of rounds', linked: true, requireAll: true,
    question: 'Enter the slips from one two-miss round and one six-miss round',
    fields: [
      { id: 'short1', kind: 'int', label: 'Two-miss slip 1', min: 1, max: 40 },
      { id: 'short2', kind: 'int', label: 'Two-miss slip 2', min: 1, max: 40 },
      { id: 'long1', kind: 'int', label: 'Six-miss slip 1', min: 1, max: 40 },
      { id: 'long2', kind: 'int', label: 'Six-miss slip 2', min: 1, max: 40 },
      { id: 'long3', kind: 'int', label: 'Six-miss slip 3', min: 1, max: 40 },
      { id: 'long4', kind: 'int', label: 'Six-miss slip 4', min: 1, max: 40 },
      { id: 'long5', kind: 'int', label: 'Six-miss slip 5', min: 1, max: 40 },
      { id: 'long6', kind: 'int', label: 'Six-miss slip 6', min: 1, max: 40 },
    ],
  }),
  's103-key-rings': recordTopic({
    id: 's103-key-rings', sections: ['10.3'], noun: 'key ring', linked: true, requireAll: true,
    question: 'Enter the shape and tag on one ring',
    fields: [
      { id: 'shape', kind: 'choice', label: 'Shape', options: ['Circle', 'Oval'], ordered: false },
      { id: 'tag', kind: 'choice', label: 'Tag', options: ['Tagged', 'Untagged'], ordered: false },
    ],
  }),
  's104-pasta-mixes': recordTopic({
    id: 's104-pasta-mixes', sections: ['10.4'], noun: 'pasta sample', linked: true, requireAll: true,
    question: 'Enter the source mix and shape of one piece',
    fields: [
      { id: 'mix', kind: 'choice', label: 'Mix', options: ['Red mix', 'Green mix'], ordered: false },
      { id: 'shape', kind: 'choice', label: 'Shape', options: ['Tube', 'Shell', 'Twist'], ordered: false },
    ],
  }),
  's105-bookmark-mix': recordTopic({
    id: 's105-bookmark-mix', sections: ['10.5'], noun: 'bookmark draw', linked: true, requireAll: true,
    question: 'Draw one bookmark from the mixed pouch and record its edge and print.',
    fields: [
      { id: 'edge', kind: 'choice', label: 'Edge', options: ['Square', 'Rounded'], ordered: false },
      { id: 'print', kind: 'choice', label: 'Print', options: ['Outline', 'Filled'], ordered: false },
    ],
  }),
  's106-sand-timer': recordTopic({
    id: 's106-sand-timer', sections: ['10.6'], noun: 'timer reading', requireAll: true,
    question: 'Time one sand timer from the first falling sand to the last grain.',
    fields: [
      { id: 'seconds', kind: 'decimal', places: 1, step: 0.1, min: 1, max: 90,
        label: 'Time to the nearest tenth', unit: 'seconds' },
    ],
  }),

  // Introduction to Stats Chapter 11 Investigate activities: one physical card draw per record.
  'stats-111-score-card': regressionCardTopic('stats-111-score-card', '11.1', ['0', '1', '2', '3', '4', '5']),
  'stats-112-plant-tag': regressionCardTopic('stats-112-plant-tag', '11.2', ['1', '2', '3', '4', '5', '6', '7', '8']),
  'stats-113-dial-calibration': regressionCardTopic('stats-113-dial-calibration', '11.3', ['1', '2', '3', '4', '5', '6']),
  'stats-114-sample-size-and-r': regressionCardTopic('stats-114-sample-size-and-r', '11.4', ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']),
  'stats-115-predict-a-reading': regressionCardTopic('stats-115-predict-a-reading', '11.5', ['A', 'B', 'C', 'D', 'E', 'F']),
  'stats-116-one-point-changes-the-fit': regressionCardTopic('stats-116-one-point-changes-the-fit', '11.6', ['A', 'B', 'C', 'D', 'E', 'F']),

  // Introduction to Stats Chapter 12 Investigate activities.
  'stats-121-three-scoring-decks': recordTopic({
    id: 'stats-121-three-scoring-decks', sections: ['12.1'], noun: 'trial', linked: true, requireAll: true,
    question: 'Record one complete round for your class.',
    fields: [
      { id: 'a', kind: 'choice', label: 'A', options: ['2', '4', '6', '8', '10', '12'], ordered: false },
      { id: 'b', kind: 'choice', label: 'B', options: ['5', '6', '7', '8', '9', '10'], ordered: false },
      { id: 'c', kind: 'choice', label: 'C', options: ['7', '9', '11', '13', '15', '17'], ordered: false },
    ],
  }),
  'stats-122-two-sources-of-variation': recordTopic({
    id: 'stats-122-two-sources-of-variation', sections: ['12.2'], noun: 'trial', linked: true, requireAll: true,
    question: 'Record one complete round for your class.',
    fields: [
      { id: 'b1', kind: 'choice', label: 'B1', options: ['11', '14', '17', '20'], ordered: false },
      { id: 'b2', kind: 'choice', label: 'B2', options: ['15', '18', '21', '24'], ordered: false },
      { id: 'b3', kind: 'choice', label: 'B3', options: ['20', '23', '26', '29'], ordered: false },
    ],
  }),
  'stats-123-f-scores-under-one-model': recordTopic({
    id: 'stats-123-f-scores-under-one-model', sections: ['12.3'], noun: 'trial', linked: true, requireAll: true,
    question: 'Record one complete round for your class.',
    fields: [
      { id: 'f', kind: 'decimal', places: 4, label: 'F score', unit: 'F', min: 0, max: 10000 },
    ],
  }),
  'stats-124-compare-two-deck-variances': recordTopic({
    id: 'stats-124-compare-two-deck-variances', sections: ['12.4'], noun: 'trial', linked: true, requireAll: true,
    question: 'Record one complete round for your class.',
    fields: [
      { id: 'copper', kind: 'choice', label: 'Copper', options: ['15', '18', '21', '24', '27', '30'], ordered: false },
      { id: 'slate', kind: 'choice', label: 'Slate', options: ['18', '20', '22', '24', '26', '28'], ordered: false },
    ],
  }),
});

// 31 characters, no I, L or O (they read as 1 and 0).
export const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export const CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;

export function getTopic(id) {
  return typeof id === 'string' && Object.hasOwn(TOPICS, id) ? TOPICS[id] : null;
}
export function getTallyTopic(id) {
  return typeof id === 'string' && Object.hasOwn(TALLY_TOPICS, id) ? TALLY_TOPICS[id] : null;
}
export function getRecordTopic(id) {
  return typeof id === 'string' && Object.hasOwn(RECORD_TOPICS, id) ? RECORD_TOPICS[id] : null;
}
export function getField(topic, id) {
  return (topic && topic.fields && typeof id === 'string' && topic.fields.find(f => f.id === id)) || null;
}
// Where a field's values live in class_values.topic.
export const storageKey = (topic, f) => f.key || `${topic.id}.${f.id}`;

const pow = f => (f.kind === 'decimal' ? 10 ** f.places : 1);
// Display value -> stored integer, or { error }. Every rule a field has is checked here, so the API and the tests share one definition.
export function toStored(f, v) {
  const unit = f.unit ? ` (${f.unit})` : '';
  if (f.kind === 'choice') {
    if (Number.isInteger(v) && v >= 0 && v < f.options.length) return { value: v };
    return { error: `${f.id} must be the number of one choice, 0 to ${f.options.length - 1} (${f.options.join(', ')}).` };
  }
  if (typeof v !== 'number' || !Number.isFinite(v)) return { error: `${f.id} must be a number.` };
  const p = pow(f), s = v * p, r = Math.round(s);
  const lo = Math.round(f.min * p), hi = Math.round(f.max * p), step = Math.round((f.step || (f.kind === 'clock' ? 5 : 1 / p)) * p);
  const onGrid = Math.abs(s - r) < 1e-6 && (r - lo) % step === 0;
  if (!onGrid || r < lo || r > hi) {
    if (f.kind === 'int') return { error: `${f.id} must be a whole number from ${f.min} to ${f.max}${unit}.` };
    if (f.kind === 'clock') return { error: `${f.id} must be minutes after midnight, ${f.min} to ${f.max}, in steps of ${f.step || 5} minutes.` };
    return { error: `${f.id} must be a number from ${f.min} to ${f.max} in steps of ${f.step || 1 / p}${unit}.` };
  }
  return { value: r };
}
// Stored integer -> display value.
export function fromStored(f, n) {
  return f.kind === 'decimal' ? Number((n / pow(f)).toFixed(f.places)) : n;
}
