/*
  Little Tokyo Archive — catalog.
  stories.js holds the words and pictures. This file says how each entry sits
  in the room: where it belongs (place), which 3D model stands in for it,
  and which cross-cutting threads it is part of.

  Keys in `items` are "<story id>:<moment number>" (first moment is 1).
  A moment in stories.js can also carry these fields directly: at, model, threads, y, doc.
*/
window.CATALOG = {

  // ---------- Places. lane: s = south side of First St, n = north side,
  //            lt = elsewhere in Little Tokyo, far = beyond the neighborhood ----------
  places: {
    'first-220':   { name: 'Anzen Hardware (today)',        sub: '220 E. First St.', lane: 's', order: 220 },
    'first-230':   { name: 'Finale Club site',              sub: '230½ E. First St.', lane: 's', order: 230 },
    'first-324':   { name: 'Fuji-kan Theater site',         sub: '324 E. First St.', lane: 's', order: 324 },
    'first-422':   { name: 'Atomic Cafe site',              sub: '422 E. First St., now a Metro station', lane: 's', order: 422 },
    'first-337':   { name: 'Suehiro Cafe, until 2024',      sub: '337 E. First St.', lane: 'n', order: 337 },
    'first-342':   { name: 'Koyasan Buddhist Temple',       sub: '342 E. First St.', lane: 's', order: 342 },
    'first-309':   { name: 'Kawasaki Building',             sub: '309 E. First St.', lane: 'n', order: 309 },
    'first-315':   { name: 'Fugetsu-Do',                    sub: '315 E. First St.', lane: 'n', order: 315 },
    'first-341':   { name: 'CRFT by Maki',                  sub: '341 E. First St.', lane: 'n', order: 341 },
    'first-347':   { name: 'Far East Building',             sub: '347 E. First St.', lane: 'n', order: 347 },
    'central':     { name: 'North Central Avenue',          sub: 'Aoyama Tree and Go For Broke Monument', lane: 'lt', order: 7 },
    'jvp':         { name: 'Japanese Village Plaza',        sub: 'Second St. entrance', lane: 'lt', order: 3.5 },
    'first-369':   { name: 'JANM Historic Building',        sub: '369 E. First St.', lane: 'n', order: 369 },
    'main-128':    { name: 'First Rafu Shimpo office',      sub: '128 N. Main St.',  lane: 'lt', order: 1 },
    'weller':      { name: 'Weller Court',                  sub: 'Onizuka St., once Weller St.', lane: 'lt', order: 2 },
    'second-232':  { name: 'Second Street',                 sub: '232 E. Second St.', lane: 'lt', order: 3 },
    'lt':          { name: 'Little Tokyo',                  sub: 'Around the neighborhood', lane: 'lt', order: 4 },
    'jaccc':       { name: 'JACCC and LTSC',                sub: 'San Pedro St.',    lane: 'lt', order: 5 },
    'janm':        { name: 'Japanese American National Museum', sub: '100 N. Central Ave.', lane: 'lt', order: 6 },
    'manzanar':    { name: 'Manzanar',                      sub: 'Owens Valley, California', lane: 'far', order: 1 },
    'heart-mountain': { name: 'Heart Mountain',             sub: 'Wyoming',          lane: 'far', order: 2 },
    'tule-lake':   { name: 'Tule Lake',                     sub: 'Northern California', lane: 'far', order: 3 },
    'oregon':      { name: 'Oregon',                        sub: 'Tualatin and Portland', lane: 'far', order: 4 }
  },

  // where a story's entries sit unless an entry says otherwise
  storyPlace: {
    'fugetsu-do': 'first-315',
    'rafu-shimpo': 'lt',
    'toyo-miyatake': 'lt',
    'anzen-hardware': 'first-309',
    'fuji-kan': 'first-324'
  },

  // ---------- Threads that cut across the stories ----------
  threads: [
    { id: 'camps',  name: '1942',          text: 'Executive Order 9066 emptied Little Tokyo. What people carried, made and wrote on the way to the camps and inside them.' },
    { id: 'back',   name: 'Coming back',   text: 'Reopenings. Shops, a newspaper and a movie house that returned, sometimes decades later.' },
    { id: 'taken',  name: 'Taken',         text: 'Demolition, eminent domain, redevelopment and rent. The ways the neighborhood has been removed from itself.' },
    { id: 'hands',  name: 'Made by hand',  text: 'Mochi, knives, photographs and type. The crafts that were passed down.' },
    { id: 'born',   name: 'Born in 1903',  text: 'A sweet shop and a newspaper started the same year, on the same street, and grew up together.' },
    { id: 'marks',  name: 'Marked',        text: 'Monuments, plaques, signs and one tree. How the neighborhood writes its memory into the street.' }
  ],

  // ---------- Per-entry settings ----------
  items: {
    // Fugetsu-Do
    'fugetsu-do:3':  { threads: ['born'] },
    'fugetsu-do:9':  { at: 'heart-mountain', threads: ['camps'] },
    'fugetsu-do:10': { at: 'heart-mountain', model: 'sugar', threads: ['camps', 'hands'] },
    'fugetsu-do:11': { at: 'first-342', threads: ['back'] },
    'fugetsu-do:12': { threads: ['back'] },
    'fugetsu-do:13': { at: 'second-232', threads: ['taken'] },
    'fugetsu-do:16': { model: 'mochi', threads: ['hands'] },
    'fugetsu-do:17': { model: 'cookie' },
    'fugetsu-do:18': { y: 2017, threads: ['hands'] },
    'fugetsu-do:19': { y: 2020 },
    'fugetsu-do:20': { y: 2024, threads: ['hands'] },

    // Rafu Shimpo
    'rafu-shimpo:1':  { at: 'main-128' },
    'rafu-shimpo:2':  { at: 'main-128', model: 'mimeo', threads: ['hands'] },
    'rafu-shimpo:3':  { at: 'first-315', threads: ['born'] },
    'rafu-shimpo:4':  { threads: ['hands'] },
    'rafu-shimpo:5':  { model: 'book' },
    'rafu-shimpo:6':  { doc: true },
    'rafu-shimpo:8':  { doc: true, threads: ['camps'] },
    'rafu-shimpo:9':  { doc: true, threads: ['back'] },
    'rafu-shimpo:10': { at: 'manzanar', threads: ['camps'] },
    'rafu-shimpo:11': { at: 'jaccc' },
    'rafu-shimpo:12': { at: 'janm' },
    'rafu-shimpo:13': { threads: ['born'] },

    // Toyo Miyatake Studio
    'toyo-miyatake:2':  { at: 'manzanar', threads: ['camps'] },
    'toyo-miyatake:3':  { at: 'manzanar', model: 'camera', threads: ['camps', 'hands'] },
    'toyo-miyatake:4':  { at: 'manzanar', threads: ['camps'] },
    'toyo-miyatake:5':  { y: 1946, threads: ['back'] },
    'toyo-miyatake:6':  { model: 'negatives', threads: ['hands'] },
    'toyo-miyatake:9':  { at: 'manzanar', model: 'wire', threads: ['camps'] },
    'toyo-miyatake:11': { at: 'first-341' },

    // Anzen Hardware
    'anzen-hardware:1':  { at: 'oregon' },
    'anzen-hardware:2':  { at: 'tule-lake', threads: ['camps'] },
    'anzen-hardware:3':  { at: 'weller' },
    'anzen-hardware:5':  { at: 'second-232', threads: ['taken'] },
    'anzen-hardware:6':  { model: 'saw' },
    'anzen-hardware:8':  { threads: ['hands'] },
    'anzen-hardware:9':  { threads: ['taken'] },
    'anzen-hardware:10': { at: 'first-220', threads: ['back', 'hands'] },

    // Fuji-kan Theater
    'fuji-kan:3': { model: 'reel' },
    'fuji-kan:5': { threads: ['camps'] },
    'fuji-kan:7': { threads: ['back'] },
    'fuji-kan:8': { threads: ['taken'] },
    'fuji-kan:9': { threads: ['back', 'marks'] }
  }
};
