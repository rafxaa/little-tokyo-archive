/*
  Little Tokyo Archive — story data.
  Each story is one card in the left-hand scroll. To add a story, copy the
  Fugetsu-Do object and change it.

  Each timeline moment becomes one full-screen scene:
    year   — shown in the rolling counter
    type   — person | place | object | account
    line   — the big sentence. Short, present tense, spoken.
    body   — the detail underneath, in small type
    images — optional; the first is the hero image
    dark   — true turns the scene black (for heavy moments)
*/

// Photos courtesy of the Kito family / Fugetsu-Do (originally from fugetsu-do.com/img/)
const FUGETSU = 'img/';

window.STORIES = [
  {
    id: 'fugetsu-do',
    name: 'Fugetsu-Do',
    kind: 'Confectionery',
    years: '1903 — present',
    address: '315 East First Street',
    cover: FUGETSU + 'fugetsu-do-exterior-1904.jpg',
    // Optional: a looping, muted video for the hero, e.g. footage from the Little Tokyo shoot.
    // Drop the file in archive/video/ and uncomment:
    // heroVideo: 'video/fugetsu-do.mp4',
    hook: 'Four generations, one counter, and a hundred and twenty years of mochi.',
    timeline: [
      {
        year: '1903', type: 'person',
        line: 'Seiichi Kito arrives from Gifu.',
        body: 'It’s May. He settles near East First Street, where about 3,000 Japanese immigrants already live.',
        images: [{ src: FUGETSU + 'seiichi-and-tei-kito-family-cropped.jpg', caption: 'Seiichi and Tei Kito with their children' }]
      },
      {
        year: '1903', type: 'place',
        line: 'By November, he’s making sweets.',
        body: 'He opens Fugetsu-Do with a couple of friends. When his partners die, he keeps it going alone for about 25 years. Tei’s brother, Sakuma, is a big part of the early success.'
      },
      {
        year: '1903', type: 'account',
        line: 'Take a free newspaper. Leave with a manju.',
        body: 'The Rafu Shimpo launches the same year. Seiichi hands out its first issues for free at his counter, and most people who come in for the paper walk out with sweets.',
        related: 'Rafu Shimpo'
      },
      {
        year: '1904', type: 'object',
        line: 'This is what it looked like.',
        body: 'The oldest surviving photographs of the shop, outside and in.',
        images: [
          { src: FUGETSU + 'fugetsu-do-exterior-1904.jpg', caption: 'Exterior, 1904' },
          { src: FUGETSU + '1904.png', caption: 'Interior, 1904' }
        ]
      },
      {
        year: '1900s', type: 'account',
        line: 'He carries the orders on his back, through the wind and the rain.',
        body: 'Seiichi makes his deliveries himself, with the sweets in a pouch worn like a backpack. Word spreads up and down the Southern California coast.'
      },
      {
        year: '1914', type: 'person',
        line: 'Twelve children. Seven survive.',
        body: 'Seiichi and Tei lose five children, including their two eldest. Tei runs the front counter and the kids help. Before New Year’s, the whole family works through the night.',
        images: [{ src: FUGETSU + 'first-kito-kids-original.jpg', caption: 'The first Kito children' }]
      },
      {
        year: '1920', type: 'person', dark: true,
        line: 'Tei dies a year after Roy is born.',
        body: 'Seiichi is left with seven children. Some of them, including baby Roy, are sent to Japan to be raised by relatives and family friends.',
        images: [{ src: FUGETSU + 'roy-with-nanny.jpg', caption: 'Roy Kito as a child' }]
      },
      {
        year: '1935', type: 'person',
        line: 'Roy comes home speaking only Japanese.',
        body: 'He’s kibei: born in America, raised in Japan. He goes to Belmont High School with his brothers and sisters to learn English, then joins the family business.',
        images: [{ src: FUGETSU + 'kito-jichan.jpg', caption: 'The Kito family with Roy' }]
      },
      {
        year: '1942', type: 'place', dark: true,
        line: 'Executive Order 9066.',
        body: 'After Pearl Harbor, the Kito family is removed from Little Tokyo and incarcerated at Heart Mountain, in Wyoming.'
      },
      {
        year: '1943', type: 'account', dark: true,
        line: 'In the camp, people give Roy their sugar.',
        body: 'Word gets around that he’s a pastry chef, so other incarcerees hand over their sugar rations and he makes mochi and manju. At Heart Mountain he meets Kazuko. They marry.',
        images: [{ src: FUGETSU + 'roy-and-kazuko-kito.jpg', caption: 'Roy and Kazuko Kito' }]
      },
      {
        year: '1945', type: 'account', dark: true,
        line: 'They come home. Their equipment doesn’t.',
        body: 'The government pushes families to resettle anywhere but the West Coast. Seiichi and Roy come back to Little Tokyo anyway. The landlord has kept their equipment over four years of unpaid storage rent. The family sleeps at Koyasan Temple, and Roy waits tables for 20 cents an hour.',
        related: 'Koyasan Buddhist Temple'
      },
      {
        year: '1946', type: 'place',
        line: 'May 5th, Boys’ Day. The doors open again.',
        body: 'Roy reopens Fugetsu-Do on East First Street, with help from the Tanahashi family.',
        images: [{ src: FUGETSU + 'roy-kito-outside-fugetsu-do-store.jpg', caption: 'Roy Kito outside the store' }]
      },
      {
        year: '1955', type: 'place',
        line: 'The building is coming down.',
        body: 'The original building is slated for demolition, so the shop moves to Second Street for about two years.'
      },
      {
        year: '1957', type: 'place',
        line: 'Uncle Nob builds the shelves. Bob Ing wires it on credit.',
        body: 'The shop is rebuilt at 315 East First Street, where it still stands. Roy pays Bob Ing back a little at a time, and the family still talks about it. Roy is now the sole owner.',
        images: [
          { src: FUGETSU + 'store-interior.jpeg', caption: 'Inside the store' },
          { src: FUGETSU + 'kito-2nd-gen-family.jpeg', caption: 'The second generation' }
        ]
      },
      {
        year: '1980', type: 'person',
        line: 'The kid with the snow cone stand takes over.',
        body: 'Brian, Roy and Kazuko’s youngest, grew up in the shop. As a teenager he leased the old soda fountain corner and sold snow cones during Nisei Week. In 1980, it’s his.',
        images: [
          { src: FUGETSU + '3-generations-kito.jpg', caption: 'Three generations' },
          { src: FUGETSU + 'brian-korey-roy-kito-in-fugetsu-do.jpg', caption: 'Brian, Korey and Roy Kito' }
        ]
      },
      {
        year: '2003', type: 'object',
        line: 'A hundred years. Strawberry mochi, peanut butter inside.',
        body: 'For the centennial, the shop makes a new flavor.',
        images: [{ src: FUGETSU + 'brian-holding-rainbow-mochi-tray.jpeg', caption: 'Brian Kito with a rainbow mochi tray' }]
      },
      {
        year: '2003', type: 'account',
        line: 'Who really invented the fortune cookie?',
        body: 'The Kitos say Seiichi did. On July 16, 2003, Brian gets a letter from the Chinese Historical Society of New England pointing to a 1927 magazine article: a Japanese American in Los Angeles invented the cookie, and David Jung, a Chinese American businessman, copied it and made it famous. People still argue about it.'
      },
      {
        year: 'Dec.', type: 'account',
        line: 'Every New Year’s, nobody sleeps.',
        body: 'Between Christmas and New Year’s, Brian makes mochi all night. Cousins show up to fill orders. Surviving the rush is a family rite of passage. Girls’ Day and Boys’ Day bring their own.',
        images: [{ src: FUGETSU + 'mochi-madness-2017.jpg', caption: 'The Mochi Madness crew, 2017' }]
      },
      {
        year: 'Now', type: 'account',
        line: 'Nothing else in Little Tokyo stayed the same.',
        body: 'A woman walks in after thirty years away and almost cries. A bride from San Francisco takes her wedding photos here, where she used to come with her grandmother. Brian won’t remodel. People remember it this way.'
      },
      {
        year: 'Now', type: 'person',
        line: 'Korey started making mochi at three.',
        body: 'Brian’s son has been in the shop since he was a baby. He’s the fourth generation, apprenticing under his dad, and he’s already mastered kurimanju, the chestnut manju that’s one of the hardest things they make.',
        images: [
          { src: FUGETSU + 'fourth-gen-korey-kito.png', caption: 'Korey Kito making mochi (CRFT by Maki)' },
          { src: FUGETSU + 'kito-family-2018.jpg', caption: 'Brian and Korey Kito' }
        ]
      }
    ],
    threads: [
      { title: 'Sugar rations', text: 'Who gave up their sugar in the camp, and why?' },
      { title: 'The room that stayed', text: 'Film the people who come back, not just the people who work there.' },
      { title: 'The fortune cookie', text: 'One cookie, two origin stories, three cities.' },
      { title: 'Four generations', text: 'Seiichi, Roy, Brian, Korey. Same counter.' },
      { title: 'Born in 1903', text: 'A sweet shop and a newspaper that grew up together.' }
    ],
    visit: ['315 East First Street', 'Los Angeles, CA 90012', 'Daily, 8 am – 6 pm', '(213) 625-8595'],
    credit: 'Courtesy of the Kito family / Fugetsu-Do',
    sources: [
      { label: 'Fugetsu-Do, “History,” by Nancy Kikuchi', url: 'https://www.fugetsu-do.com/history.html' }
    ]
  },

  // Forthcoming stories: shown in the list, not yet archived.
  {
    id: 'rafu-shimpo',
    name: 'Rafu Shimpo',
    kind: 'Newspaper',
    years: '1903 — present',
    address: '128 North Main Street (first office)',
    cover: 'img/rafu/press.png',
    hook: 'Little Tokyo’s newspaper. Started on a mimeograph in 1903, silenced in 1942, and still printing.',
    timeline: [
      {
        year: '1903', type: 'place',
        line: 'A newspaper starts upstairs at 128 North Main Street.',
        body: 'Three men, Rippo Iijima, Masaharu Yamaguchi and Seijiro Shibuya, put out the first issue of the Rafu Shimpo from a second-floor room. The name means “Los Angeles New Report.”'
      },
      {
        year: '1903', type: 'object',
        line: 'The first issue is copied on a mimeograph.',
        body: 'No printing press yet. The first Rafu Shimpo is duplicated by hand-cranked mimeograph.'
      },
      {
        year: '1903', type: 'account',
        line: 'Down the street, a sweet shop hands it out for free.',
        body: 'Seiichi Kito, who opens Fugetsu-Do the same year, gives away early copies of the paper at his counter. People come in for the news and leave with sweets.',
        related: 'Fugetsu-Do'
      },
      {
        year: '1904', type: 'object',
        line: 'Real type. Every day.',
        body: 'By 1904–1905 the paper goes daily and switches to typeset printing. Masaharu Yamaguchi takes over as publisher from Seijiro Shibuya.',
        images: [{ src: 'img/rafu/press.png', caption: 'The Rafu Shimpo’s presses (undated)' }]
      },
      {
        year: '1908', type: 'object',
        line: 'A whole community, in one book.',
        body: 'The paper publishes its first yearbook: a directory of the community’s organizations, businesses, notable people and greetings. A record of who was here.',
        images: [{ src: 'img/rafu/yearbook.png', caption: 'L.A. Japanese Daily News Year Book, published by the Rafu Shimpo' }]
      },
      {
        year: '1926', type: 'object',
        line: 'A page in English, for the kids born here.',
        body: 'A Sunday special edition carries the paper’s first English section, written for the American-born Nisei generation.',
        images: [{ src: 'img/rafu/front-page-1929.png', caption: 'An English-language front page, 1929' }]
      },
      {
        year: '1931', type: 'place',
        line: 'The first Nisei Week.',
        body: 'The Rafu’s own timeline dates the first Nisei Week festival to 1931. The Nisei Week Foundation and most other histories give 1934. Either way, it still runs every summer.',
        related: 'Nisei Week',
        images: [{ src: 'img/rafu/nisei-week.png', caption: 'A Nisei Week gathering (undated)' }]
      },
      {
        year: '1942', type: 'object', dark: true,
        line: '“We’ll Meet Again.”',
        body: 'Executive Order 9066 sends Japanese Americans on the West Coast into camps. On Saturday, April 4, 1942, the Rafu runs an editorial under that headline. It counts 132,000 Japanese residents in the U.S., two-thirds of them citizens, and says morale will matter almost as much as food. Then the paper stops publishing.',
        images: [{ src: 'img/rafu/well-meet-again-1942.png', caption: '“We’ll Meet Again,” April 4, 1942' }]
      },
      {
        year: '1946', type: 'place', dark: true,
        line: 'Back at the old address. One question on the front page.',
        body: 'The Rafu Shimpo reopens at its prewar location. On December 21, 1946, Section Two leads with a single word: “Resettlement?”',
        images: [{ src: 'img/rafu/resettlement-1946.png', caption: 'Section Two, December 21, 1946' }]
      },
      {
        year: '1969', type: 'place',
        line: 'The first pilgrimage back to Manzanar.',
        body: 'Former incarcerees and their families make the first annual Manzanar Pilgrimage to the camp site in the Owens Valley.',
        images: [{ src: 'img/rafu/manzanar-sign.png', caption: 'The Manzanar War Relocation Center sign' }]
      },
      {
        year: '1979', type: 'place',
        line: 'The neighborhood builds its own institutions.',
        body: 'Little Tokyo Service Center opens in June 1979. The Japanese American Cultural & Community Center (JACCC) forms in March 1980.'
      },
      {
        year: '1999', type: 'place',
        line: 'A museum for all of it.',
        body: 'In January 1999, the Japanese American National Museum opens its new pavilion in Little Tokyo.',
        images: [{ src: 'img/rafu/janm.png', caption: 'Japanese American National Museum, Little Tokyo' }]
      },
      {
        year: '2003', type: 'account',
        line: 'One hundred years. So does the sweet shop.',
        body: 'The Rafu celebrates its 100th anniversary in April 2003, the same year Fugetsu-Do turns 100.',
        related: 'Fugetsu-Do'
      },
      {
        year: '2021', type: 'object',
        line: 'Still here, in two languages.',
        body: 'The paper relaunches rafu.com. It is still a bilingual Japanese and English daily, based in Los Angeles.'
      }
    ],
    threads: [
      { title: 'We’ll Meet Again', text: 'The last editorial before the camps. Who wrote it, and who read it?' },
      { title: 'The yearbook', text: 'A 1908 directory as a census of a community. Find the families still here.' },
      { title: 'Two languages', text: 'The English section, the Issei and the Nisei: one paper, two generations.' },
      { title: 'Born in 1903', text: 'A newspaper and a sweet shop that grew up together.' },
      { title: 'Resettlement?', text: 'Coming home in 1946, told through the paper that came home too.' }
    ],
    visitLabel: 'Read',
    visit: ['rafu.com', 'Bilingual, Japanese and English'],
    credit: 'The Rafu Shimpo',
    sources: [
      { label: 'The Rafu Shimpo, “Rafu Timeline: The First 100 Years”', url: 'https://rafu.com/rafu-timeline/' }
    ]
  },
  {
    id: 'toyo-miyatake',
    name: 'Toyo Miyatake Studio',
    kind: 'Photographer',
    years: '1923 — present',
    address: 'Little Tokyo, then San Gabriel',
    cover: 'img/miyatake/milk-crate-2001.jpg',
    hook: 'A photographer smuggles a lens into a concentration camp. His family keeps photographing Little Tokyo for a hundred years.',
    timeline: [
      {
        year: '1923', type: 'place',
        line: 'Toyo Miyatake opens a photo studio in Little Tokyo.',
        body: 'An Issei photographer sets up shop near First Street. A year later, on November 6, 1924, his oldest son Archie is born in Little Tokyo.'
      },
      {
        year: '1942', type: 'account', dark: true,
        line: 'Pull down the shades.',
        body: 'On May 9, 1942, the family leaves Boyle Heights for Manzanar. Archie remembers being told to lower the train shades on the way, and seven people sharing a single room once they arrived.'
      },
      {
        year: '1942', type: 'object', dark: true,
        line: '“I snuck in a lens and some film holders.”',
        body: 'Cameras are banned for incarcerees. Toyo brings a lens anyway and plans to have a carpenter build a wooden box around it: a secret camera. Later the camp director lets him shoot in the open, and he becomes Manzanar’s photographer.'
      },
      {
        year: '1944', type: 'person', dark: true,
        line: 'Block 15 and Block 20.',
        body: 'At Manzanar High School, Archie meets Takeko “Take” Maeda. She lives in Block 15; the Miyatakes are in Block 20. He graduates with the Class of ’44. They’ll be married 67 years.'
      },
      {
        year: 'Postwar', type: 'place',
        line: 'The studio opens again.',
        body: 'After the war Toyo reopens in Little Tokyo. His wife Hiro, and later Take, run the business side while the men shoot.'
      },
      {
        year: '1979', type: 'object',
        line: 'Eighteen thousand negatives.',
        body: 'Toyo dies in 1979, and Archie makes it his work to keep the Manzanar photographs in front of students. For the 1983 book “Little Tokyo: A Hundred Years in Pictures,” he opens up more than 18,500 negatives and contact prints.'
      },
      {
        year: '1985', type: 'place',
        line: 'The studio moves. Archie doesn’t leave.',
        body: 'The business relocates to San Gabriel, but Archie stays on the Little Tokyo Business Association board and keeps shooting the neighborhood: Nisei Week parades from a ladder at Second and San Pedro, and one family’s portrait every five years, for decades.',
        images: [{ src: 'img/miyatake/nisei-week-queen-1990.jpg', caption: 'Archie posing Nisei Week Queen Sandra Posey, 1990. Photo: Mario G. Reyes' }]
      },
      {
        year: '2001', type: 'object',
        line: 'A man on a milk crate, photographing First Street.',
        body: 'Brian Kito of Fugetsu-Do catches Archie standing on a milk crate in the middle of First Street, camera up.',
        images: [{ src: 'img/miyatake/milk-crate-2001.jpg', caption: 'Archie Miyatake on First Street, 2001. Photo: Brian Kito' }],
        related: 'Fugetsu-Do'
      },
      {
        year: '2004', type: 'object',
        line: 'Thanked with a piece of barbed wire.',
        body: 'When the Manzanar Interpretive Center opens, Archie and Take are honored for their volunteer work with a length of barbed wire from the camp.',
        images: [
          { src: 'img/miyatake/barbed-wire-2004.jpg', caption: 'Archie and Take with the barbed-wire award, 2004. Photo: Mario Gershom Reyes / Rafu Shimpo' },
          { src: 'img/miyatake/nisei-week-2005.jpg', caption: 'At the Nisei Week Grand Parade, August 2005. Photo: Mario Gershom Reyes / Rafu Shimpo' }
        ]
      },
      {
        year: '2016', type: 'person',
        line: 'Archie, and then Take.',
        body: 'Archie dies on December 20, 2016. Take dies on May 4, 2022, at 94.',
        images: [{ src: 'img/miyatake/archie-take-2006.jpg', caption: 'Archie and Take Miyatake, 2006. Photo: Alisa Lynch' }]
      },
      {
        year: '2023', type: 'object',
        line: 'A hundred years, twelve photographs.',
        body: 'For the studio’s centennial, “Through the Lens of Little Tokyo” opens at CRFT by Maki, 341 E. First St., with 12 historic and never-released photos. Grandson Alan Miyatake hangs the prints himself.',
        images: [{ src: 'img/miyatake/centennial-exhibit.jpg', caption: 'Alan Miyatake hanging the centennial exhibit, 2023. Photo: Mariko Lochridge' }]
      }
    ],
    threads: [
      { title: 'The secret camera', text: 'A lens, a wooden box, and photographs that weren’t supposed to exist.' },
      { title: 'Every five years', text: 'One family, photographed by the same man for decades. Find them.' },
      { title: 'Block 15, Block 20', text: 'A love story that starts in a camp high school.' },
      { title: 'Three generations behind the lens', text: 'Toyo, Archie, Alan. Who holds the camera now?' }
    ],
    visit: ['Toyo Miyatake Studio', 'San Gabriel, CA'],
    credit: 'The Rafu Shimpo; photos by Alisa Lynch, Mario Gershom Reyes, Mariko Lochridge and Brian Kito',
    sources: [
      { label: 'Rafu Reports, “Manzanar Committee Mourns Loss of ‘a Giant in Our Community’,” Dec. 23, 2016', url: 'https://rafu.com/2016/12/manzanar-committee-mourns-loss-of-a-giant-in-our-community/' },
      { label: 'Ellen Endo, “He Captured Us at Our Best, One Frame at a Time,” Dec. 28, 2016', url: 'https://www.rafumarket.com/post/he-captured-us-at-our-best-one-frame-at-a-time' },
      { label: 'Ellen Endo, “Remembering ‘Take’ Miyatake,” May 17, 2022', url: 'https://rafu.com/2022/05/remembering-take-miyatake-photo-studio-matriarch-passes-at-94/' },
      { label: 'Rafu Reports, “A Century of Little Tokyo in Focus,” Dec. 1, 2023', url: 'https://rafu.com/2023/12/a-century-of-little-tokyo-in-focus/' }
    ]
  },

  {
    id: 'anzen-hardware',
    name: 'Anzen Hardware',
    kind: 'Hardware store',
    years: '1946 — present',
    address: '220 East First Street',
    cover: 'img/anzen/storefront-2020.jpg',
    hook: 'Two earthquakes, eminent domain, a pandemic and an eviction. Seventy-nine years of Japanese tools, and the founder’s family still holds the keys.',
    timeline: [
      {
        year: '1919', type: 'person',
        line: 'Tsutomu Maehara is born in Oregon.',
        body: 'Born in Tualatin, he moves with his family to Hiroshima Prefecture in 1925, and comes back to Portland in 1938.'
      },
      {
        year: '1942', type: 'place', dark: true,
        line: 'Three months at Tule Lake.',
        body: 'During the war Maehara is held at Tule Lake for about three months, then leaves to farm with his sister and brother-in-law in Ontario, Oregon.'
      },
      {
        year: '1946', type: 'object',
        line: 'Linens for the hotels.',
        body: 'At 26, Maehara opens Anzen Hotel Supply at 106 Weller Street, selling sheets and supplies to Little Tokyo’s single-room-occupancy hotels. He gives rent-free rooms at the Oregon Hotel to young arrivals from Japan.',
        images: [{ src: 'img/anzen/maehara-takatani.jpg', caption: 'Tsutomu Maehara and Nori Takatani' }]
      },
      {
        year: '1954', type: 'person',
        line: 'A survivor of Hiroshima comes to work.',
        body: 'Nori Takatani, born in 1938 and a survivor of the atomic bombing of Hiroshima, joins the store. He’s a distant relative of Maehara’s. He’ll stay for nearly seventy years, and he never uses a computer.'
      },
      {
        year: '1978', type: 'place',
        line: 'A branch on Second Street, until the city takes the block.',
        body: 'From 1978 to 1984 Anzen runs a second store at 232 E. 2nd St., on the old Star Garden site. It closes when the block is taken by eminent domain.'
      },
      {
        year: '1987', type: 'place',
        line: 'The ground moves. Twice.',
        body: 'The Whittier Narrows earthquake pushes the store to 353 E. First St. In 1994 the Northridge earthquake makes that building unlivable, and Anzen moves to 309 E. First St. in the Kawasaki Building, under a neon sign shaped like a handsaw.'
      },
      {
        year: '2020', type: 'object',
        line: 'Gloves, a T-shirt and a packet of seeds.',
        body: 'Someone damages the storefront windows with acid paint, and Takatani isn’t sure the store will make it through the year. Neighbors at CRFT by Maki and Azay put together a $55 gift box to raise money: an Anzen T-shirt, work gloves, binchōtan charcoal and Japanese seed packets.',
        images: [
          { src: 'img/anzen/gift-box.jpg', caption: 'The fundraiser gift box, 2020. Photo: Dave Wu' },
          { src: 'img/anzen/restocking.jpg', caption: 'Nori Takatani restocking the aisles. Photo: Dave Wu' }
        ]
      },
      {
        year: '2022', type: 'object',
        line: 'Seventy-five years of tools.',
        body: 'Anzen marks its 75th anniversary. On the shelves: Japanese woodworking tools, sukiyaki pots, tabi, binchōtan, and knives from a maker that’s been at it for 600 years.',
        images: [
          { src: 'img/anzen/tools.jpg', caption: 'Japanese woodworking tools. Photo: Mano-Ya' },
          { src: 'img/anzen/knives.jpg', caption: 'Takatani packaging knives. Photo: Dave Wu' }
        ]
      },
      {
        year: '2023', type: 'account', dark: true,
        line: 'Evicted during the holidays.',
        body: 'A neighboring shop owner says the landlord doubled Anzen’s rent. In December 2023 the Rafu reports that the legacy business has been evicted.'
      },
      {
        year: '2025', type: 'place',
        line: 'The founder’s daughter opens the doors again.',
        body: 'In December 2025 Anzen reopens at 220 E. First St., run by Maehara’s youngest child Jo Ann Hirose, Philip Hirose, and Rockett Ito Wong, who sharpens knives by hand on whetstones.',
        images: [
          { src: 'img/anzen/hirose-wong-2025.jpg', caption: 'Philip Hirose, Rockett Ito Wong and Jo Ann Hirose, 2025' },
          { src: 'img/anzen/storefront-2025.jpg', caption: 'The new storefront at 220 E. First St.' }
        ]
      }
    ],
    threads: [
      { title: 'Five addresses', text: 'Follow one store across Little Tokyo, pushed by earthquakes, the city and rent.' },
      { title: 'Nori Takatani', text: 'Hiroshima survivor, boxing promoter, singer, seventy years behind one counter.' },
      { title: 'The whetstone', text: 'A knife sharpener as the new keeper of an old store.' },
      { title: 'Legacy vs. landlord', text: 'What it takes for a legacy business to survive on First Street now.' }
    ],
    visit: ['220 East First Street', 'Weekends, 10 am – 4 pm', 'and by appointment'],
    credit: 'The Rafu Shimpo; photos by Dave Wu and Mano-Ya',
    sources: [
      { label: 'Mike Okamura, “Building on Tradition,” Jan. 2, 2022', url: 'https://rafu.com/2022/01/building-on-tradition-little-tokyo-legacy-business-anzen-hardware-marks-75th-anniversary' },
      { label: 'Mariko Lochridge, “Celebrating the Legacy of Little Tokyo’s Anzen Hardware,” Nov. 14, 2020', url: 'https://rafu.com/2020/11/celebrating-the-legacy-of-little-tokyos-anzen-hardware/' },
      { label: 'Peter Yoon, “Little Tokyo Legacy Business Evicted During the Holidays,” Dec. 18, 2023', url: 'https://rafu.com/2023/12/little-tokyo-legacy-business-evicted-during-the-holidays/' },
      { label: 'Rafu Shimpo, “Anzen Hardware Reopens in Little Tokyo,” Dec. 15, 2025', url: 'https://rafu.com/2025/12/anzen-hardware-reopens-in-little-tokyo/' }
    ]
  },

  {
    id: 'fuji-kan',
    name: 'Fuji-kan Theater',
    kind: 'Movie house',
    years: '1925 — 1964',
    address: '324 East First Street',
    cover: 'img/fujikan/century-old-photo.jpg',
    hook: 'Little Tokyo’s first movie house. Silent films, a live narrator, three lives under three names, and a sign where it used to stand.',
    timeline: [
      {
        year: '1924', type: 'person',
        line: 'The shop owners chip in for a theater.',
        body: 'Yasuasaburo Fujimoto and Katsugoro Kawase raise money from Little Tokyo’s merchants to build a movie house.'
      },
      {
        year: '1925', type: 'place',
        line: 'October 20th. The lights go down.',
        body: 'The Fuji-kan opens at 324 E. First St., on the south side of the street just east of San Pedro, showing American silent films.'
      },
      {
        year: '1926', type: 'object',
        line: 'The Golden Demon.',
        body: 'On February 15, 1926, the theater reopens with “Konjiki Yasha” (Shochiku, 1922), believed to be the first Japanese silent film ever shown in Los Angeles.'
      },
      {
        year: '1930s', type: 'account',
        line: 'A man stands beside the screen and tells you the story.',
        body: 'The benshi, or live narrator, Tochuken Namiemon voices the films. Tickets are 50 cents. The Rafu calls the Fuji-kan Little Tokyo’s one and only entertainment venue. Many of the films star Sessue Hayakawa, who first acted on a Little Tokyo stage.',
        related: 'Rafu Shimpo'
      },
      {
        year: '1942', type: 'account', dark: true,
        line: 'The owner is arrested. The screen goes dark.',
        body: 'As the war begins, the theater’s owner is falsely arrested for supposedly spreading propaganda, and the Fuji-kan closes. Executive Order 9066 follows on February 19, 1942.'
      },
      {
        year: '1945', type: 'place',
        line: 'The Linda Lea, for Bronzeville.',
        body: 'With Japanese Americans gone, the neighborhood becomes Bronzeville. The building reopens as the Linda Lea Theatre for the African American community. About a decade later, the Linda Lea moves to Main Street.'
      },
      {
        year: '1955', type: 'place',
        line: 'The Kinema.',
        body: 'The Nichibei Kinema Company, led by Shunsuke Kumamoto, buys the building back and reopens it as the Kinema on August 13, 1955. Japanese film stars sometimes show up for Nisei Week openings.'
      },
      {
        year: '1964', type: 'place', dark: true,
        line: 'Redevelopment takes it.',
        body: 'The city acquires the property for redevelopment, the Kinema is evicted, and the building is torn down by 1964.'
      },
      {
        year: '2025', type: 'object',
        line: 'A hundred years later, a sign.',
        body: 'On October 30, 2025, the Little Tokyo Historical Society and the Japanese American National Museum unveil a Historic-Cultural Monument sign near the site. Kawase’s granddaughter, Ann Abe, is there. So is a century-old photograph of the Fuji-kan.',
        images: [
          { src: 'img/fujikan/century-old-photo.jpg', caption: 'Bradly Hammond, Kristen Hayashi and Bill Watanabe with the century-old Fuji-kan photo. Photo: J.K. Yamamoto / Rafu Shimpo' },
          { src: 'img/fujikan/monument-sign.jpg', caption: 'The Historic-Cultural Monument sign' }
        ]
      },
      {
        year: '2025', type: 'person',
        line: 'The founder’s granddaughter.',
        body: 'Ann Abe, granddaughter of co-founder Katsugoro Kawase, attends the unveiling. Afterward, at JANM, film scholar Daisuke Miyao talks about Sessue Hayakawa over retro candy: Mary Janes and Bit-o-Honey.',
        images: [
          { src: 'img/fujikan/abe.jpg', caption: 'Paul and Ann Abe at the unveiling' },
          { src: 'img/fujikan/lths-members.jpg', caption: 'LTHS members under the new marker. Photo: J.K. Yamamoto / Rafu Shimpo' }
        ]
      }
    ],
    threads: [
      { title: 'The benshi', text: 'Before talkies, a live voice in the dark. Who were the narrators?' },
      { title: 'Three names, one building', text: 'Fuji-kan, Linda Lea, Kinema: Little Tokyo and Bronzeville in one room.' },
      { title: 'Sessue Hayakawa', text: 'From a Little Tokyo stage to Hollywood stardom.' },
      { title: 'Only a sign', text: 'How do you film a place that no longer exists?' }
    ],
    visit: ['Monument sign near 324 East First Street', 'Little Tokyo, Los Angeles'],
    credit: 'The Rafu Shimpo; photos by J.K. Yamamoto',
    sources: [
      { label: 'Rafu Shimpo, “Fuji-kan Theater Historical-Cultural Monument Sign to Be Unveiled,” Oct. 24, 2025', url: 'https://rafu.com/2025/10/fuji-kan-theater-historical-cultural-monument-sign-to-be-unveiled/' },
      { label: 'Rafu Shimpo, “Fuji-kan Theater Historical-Cultural Monument Sign Unveiled in Little Tokyo,” Nov. 7, 2025', url: 'https://rafu.com/2025/11/fuji-kan-theater-historical-cultural-monument-sign-unveiled-in-little-tokyo/' }
    ]
  },

  /* =========================================================
     Landmarks and objects. Each moment can say how it sits in the room:
       model   — which 3D model stands in for it (see models.js)
       at      — a place id from catalog.js
       threads — cross-cutting threads it belongs to
       y       — a year to sort by, when the label isn't a year
     ========================================================= */

  {
    id: 'aoyama-tree',
    name: 'Aoyama Tree',
    kind: 'Tree',
    years: '1920 — present',
    address: 'North Central Avenue',
    place: 'central',
    hook: 'A fig tree that outlived the temple it was planted beside.',
    timeline: [
      {
        year: '1912', type: 'person',
        line: 'A priest opens a mission in a storefront.',
        body: 'Rev. Shutai Aoyama came to the United States in 1909 and worked on farms, on railroads and in shipyards beside other Japanese immigrants. In 1912 he founded the Koyasan Daishi Mission on Commercial Street.'
      },
      {
        year: '1920', type: 'object', model: 'tree', threads: ['marks'],
        line: 'A fig tree at the temple door.',
        body: 'In 1920 the mission moves to North Central Avenue, with a Moreton Bay fig standing at its entrance. Most accounts say it was planted that year. Today it is about 60 feet tall and 70 feet wide, growing out of a city parking lot.'
      },
      {
        year: '1935', type: 'account', threads: ['camps'],
        line: 'Troop 379 goes to Washington.',
        body: 'In February 1935, President Franklin D. Roosevelt names the temple’s Boy Scout Troop 379 an outstanding troop, and the boys travel to Washington, D.C. Seven years later, his Executive Order 9066 sends their congregation to the camps.'
      },
      {
        year: '1950s', type: 'place', y: 1952, threads: ['taken'],
        line: 'The temple is razed. The tree stays.',
        body: 'The congregation had moved to a new temple on East First Street in 1940. The city later tears down the old Central Avenue building for a police parking lot. The fig is left standing in the asphalt.'
      },
      {
        year: '2008', type: 'place', threads: ['marks'],
        line: 'Historic-Cultural Monument No. 920.',
        body: 'Deanna Matsumoto of the Little Tokyo Historical Society files the application in 2007. The city designates the tree a monument in 2008, and a ceremony is held under it on July 17.'
      }
    ],
    threads: [
      { title: 'What the tree saw', text: 'A century of one corner, told from a fixed point.' },
      { title: 'Troop 379', text: 'Honored by the president who would later remove them.' }
    ],
    visit: ['City parking lot on N. Central Ave.', 'just north of JANM'],
    credit: 'No open-licensed photograph was found; the tree is shown as a 3D model.',
    sources: [
      { label: 'The Cultural Landscape Foundation, “Landslide 2010: Every Tree”', url: 'https://www.tclf.org/sites/default/files/microsites/everytree/aoyama.html' },
      { label: 'Eric Brightwell, “Those Useless Trees: The Aoyama Tree”', url: 'https://ericbrightwell.com/2016/05/08/those-useless-trees-the-aoyama-tree/' },
      { label: 'Discover Nikkei, “Aoyama Tree Designation Ceremony, July 17, 2008”', url: 'https://discovernikkei.org/en/nikkeialbum/albums/293/?view=list' }
    ]
  },

  {
    id: 'go-for-broke',
    name: 'Go For Broke Monument',
    kind: 'Monument',
    years: '1999 — present',
    address: 'North Central Avenue, beside JANM',
    place: 'central',
    cover: 'img/places/go-for-broke.jpg',
    hook: 'A tilted hill of black granite carrying more than 16,000 names.',
    timeline: [
      {
        year: '1989', type: 'person',
        line: 'The veterans decide to build it themselves.',
        body: 'Japanese American veterans found the 100th/442nd/MIS World War II Memorial Foundation to honor the Nisei who served, many of whom enlisted from behind barbed wire.'
      },
      {
        year: '1991', type: 'account',
        line: 'The slope is the hill they charged.',
        body: 'Roger M. Yanagita’s design is chosen from 138 entries. He drew it from soldiers’ own accounts: the incline stands for the hills they took, including the rescue of the “Lost Battalion,” and for the uphill fight to prove their loyalty.'
      },
      {
        year: '1999', type: 'object', model: 'monument', threads: ['camps', 'marks'],
        line: 'More than 16,000 names in black granite.',
        body: 'The monument is presented to the City of Los Angeles on June 5, 1999, before about 1,500 guests. A circle about 40 feet across, it rises to a curved wall of names, with stars beside those killed in action. Veteran Ben Tamashiro wrote the inscription, which ends: “never again shall any group be denied liberty and the rights of citizenship.”',
        images: [
          { src: 'img/places/go-for-broke.jpg', caption: 'Go For Broke Monument. Photo: DocFreeman24, CC BY-SA 4.0' },
          { src: 'img/places/go-for-broke-names.jpg', caption: 'The wall of names. Photo: Matsujima, CC BY-SA 4.0' }
        ]
      }
    ],
    threads: [
      { title: 'From the camp to the front', text: 'Men who volunteered while their families were held behind wire.' },
      { title: 'One name', text: 'Pick a single name on the wall and find out who it was.' }
    ],
    visit: ['N. Central Ave., beside JANM', 'Open air, always open'],
    credit: 'Wikimedia Commons: DocFreeman24 and Matsujima, CC BY-SA 4.0',
    sources: [
      { label: 'Go For Broke National Education Center, “About the Monument”', url: 'https://goforbroke.org/monument-history-and-design' },
      { label: 'PBS SoCal, “Go For Broke Commemorates Japanese American Soldiers”', url: 'https://www.pbssocal.org/history-society/go-for-broke-commemorates-japanese-american-soldiers' }
    ]
  },

  {
    id: 'challenger',
    name: 'Challenger Monument',
    kind: 'Monument',
    years: '1990 — present',
    address: 'Astronaut Ellison S. Onizuka Street',
    place: 'weller',
    cover: 'img/places/challenger.jpg',
    hook: 'A one-tenth-scale space shuttle, standing ready for launch in a shopping court.',
    timeline: [
      {
        year: '1986', type: 'person',
        line: 'Ellison Onizuka does not come home.',
        body: 'On January 28, 1986, Onizuka, the first Japanese American astronaut, and six crewmates die when the Space Shuttle Challenger breaks apart after launch. The city renames the street through Weller Court for him.'
      },
      {
        year: '1989', type: 'person',
        line: 'A businessman asks for a monument.',
        body: 'Hiromichi Kume, a leader of the Japan Business Association, asks the Onizuka Memorial Board to back one. Darlene Kuba chairs the committee, and most of the money comes from the association’s members.'
      },
      {
        year: '1990', type: 'object', model: 'shuttle', threads: ['marks'],
        line: 'A shuttle, built by a model shop in Hawthorne.',
        body: 'Dedicated on October 19, 1990, the monument is a 1/10-scale Challenger on its launch stack, 27 feet tall on a black granite base. Isao Hirai’s Scale Model Company designed, built and installed it. Lorna Onizuka and astronauts from NASA and Japan attend.',
        images: [{ src: 'img/places/challenger.jpg', caption: 'Space Shuttle Challenger Monument, 2026. Photo: Alexis Doine, CC0' }]
      },
      {
        year: '2011', type: 'account',
        line: 'Twenty-one years later, the same shop takes it back.',
        body: 'In March 2011 the shuttle is taken down, refurbished by its maker and repainted to match Challenger as it looked on its last flight. Every January 28, the Memorial Board lays a wreath at its base.'
      }
    ],
    threads: [
      { title: 'The model maker', text: 'A man who builds a monument, then restores it two decades on.' },
      { title: 'January 28', text: 'The wreath, the same day every year.' }
    ],
    visit: ['Weller Court', 'Astronaut Ellison S. Onizuka St.'],
    credit: 'Wikimedia Commons: Alexis Doine, CC0',
    sources: [
      { label: 'Onizuka Memorial, “Space Shuttle Challenger Monument”', url: 'https://onizukamemorial.org/space-shuttle-challenger-and-monument' },
      { label: 'Rafu Shimpo, “Remembering the Challenger Seven”', url: 'https://rafu.com/2021/02/remembering-the-challenger-seven/' }
    ]
  },

  {
    id: 'friendship-knot',
    name: 'Friendship Knot',
    kind: 'Sculpture',
    years: '1981 — present',
    address: 'Weller Court',
    place: 'weller',
    cover: 'img/places/friendship-knot.jpg',
    hook: 'A giant white knot by a sculptor who was incarcerated, wounded in the war, and then left America for good.',
    timeline: [
      {
        year: '1941', type: 'person', threads: ['camps'],
        line: 'Pearl Harbor is attacked on his eighteenth birthday.',
        body: 'Shinkichi Tajiri was born in Watts on December 7, 1923. His family is later incarcerated at Poston, Arizona, where he assists the sculptor Isamu Noguchi.'
      },
      {
        year: '1943', type: 'person', threads: ['camps'],
        line: 'He enlists, mostly to get out of camp.',
        body: 'Tajiri serves with the 442nd Regimental Combat Team and is wounded in Italy. In 1948 he leaves the United States for what he calls self-imposed exile, and settles in the Netherlands in 1956. He keeps his citizenship and votes from abroad all his life.'
      },
      {
        year: '1981', type: 'object', model: 'knot', threads: ['marks'],
        line: '“Put a knot in the middle of a jungle, and everyone knows what it means.”',
        body: 'Commissioned by Friends of Little Tokyo Arts in 1979, the sculpture is unveiled in 1981 as “Square Knot” and renamed “Friendship Knot” for renewed ties between Japan and the United States. Mayor Tom Bradley officiates, and Senator Daniel Inouye attends.',
        images: [{ src: 'img/places/friendship-knot.jpg', caption: 'Friendship Knot, Weller Court. Photo: Justintran95, CC BY-SA 4.0' }]
      },
      {
        year: '1996', type: 'account',
        line: 'The sculptor writes to the newspaper.',
        body: 'Tajiri sends a letter to the Rafu Shimpo protesting a plaque honoring a construction company’s founder, which had been added to his sculpture without his permission.',
        related: 'Rafu Shimpo'
      }
    ],
    threads: [
      { title: 'Exile', text: 'An American artist who fought for the country and could not live in it.' },
      { title: 'Whose monument?', text: 'A plaque, a letter, and who gets to name public art.' }
    ],
    visit: ['Weller Court', 'near Second and San Pedro Streets'],
    credit: 'Wikimedia Commons: Justintran95, CC BY-SA 4.0',
    sources: [
      { label: 'Rafu Shimpo, “What a Simple Knot Can Teach Us About American Identity,” 2024', url: 'https://rafu.com/2024/09/what-a-simple-knot-can-teach-us-about-american-identity/' }
    ]
  },

  {
    id: 'far-east-cafe',
    name: 'Far East Café',
    kind: 'Restaurant',
    years: '1935 — present',
    address: '347 East First Street',
    place: 'first-347',
    cover: 'img/places/far-east.jpg',
    hook: 'A Chinese restaurant under a neon “Chop Suey” sign that fed families on credit when they came home from the camps.',
    timeline: [
      {
        year: '1935', type: 'place',
        line: 'Five cousins open a restaurant.',
        body: 'The Jung cousins, from Hoyping by way of a laundry in Mason City, Iowa, open the Far East Café in a 1890s building remodeled that year in Art Deco style. The actress Anna May Wong comes to the opening.'
      },
      {
        year: '1935', type: 'object', model: 'chopsuey', threads: ['marks'],
        line: 'Chop Suey, in neon.',
        body: 'A tall vertical sign hangs off the front of the building: “Far East” on top, “Chop Suey” stacked letter by letter below. Inside are dark red booths, lacquered wood partitions and a glass counter by the door.',
        images: [{ src: 'img/places/far-east.jpg', caption: 'Far East Café and its Chop Suey sign. Photo: David Roberts, public domain' }]
      },
      {
        year: '1945', type: 'account', threads: ['back'],
        line: 'Eat now. Pay when you can.',
        body: 'Because its owners are Chinese, the café stays open through the war. When Japanese Americans return from the camps with nothing, many lodging at Koyasan Temple across the street, it lets them eat and pay later. George Wakiji, back from Gila River, remembers at least four bowls of rice each after Friday night games: “I can still vividly recall the dark cherry wood panels.”'
      },
      {
        year: '1994', type: 'place',
        line: 'The earthquake closes the doors.',
        body: 'The Northridge earthquake damages the building. It is red-tagged and the restaurant closes.'
      },
      {
        year: '2003', type: 'place', threads: ['back'],
        line: 'Sixteen apartments, and the sign is lit again.',
        body: 'The building is donated to the Little Tokyo Service Center in 2001. A $3.7 million rehabilitation finished in December 2003 creates 16 affordable apartments and brings back the neon blade sign. The restaurant space reopens as Far Bar.'
      }
    ],
    threads: [
      { title: 'On credit', text: 'A Chinese family feeding Japanese American families who had lost everything.' },
      { title: 'The booths', text: 'Everyone who grew up here has a Far East memory. Collect them.' }
    ],
    visit: ['347 East First Street', 'Now Far Bar'],
    credit: 'Wikimedia Commons: David Roberts, public domain',
    sources: [
      { label: 'National Park Service, “Little Tokyo Historic District”', url: 'https://www.nps.gov/places/little-tokyo-historic-district.htm' },
      { label: 'Discover Nikkei, “Far East Café Reunion”', url: 'https://discovernikkei.org/en/journal/2008/10/17/far-east-cafe-reunion/' },
      { label: 'Rafu Shimpo, “Far Bar Looks to the Past to Adapt to COVID-19”', url: 'https://rafu.com/2020/08/far-bar-looks-to-the-past-to-adapt-to-covid-19/' }
    ]
  },

  {
    id: 'ireicho',
    name: 'Ireichō',
    kind: 'Book of names',
    years: '2022 — present',
    address: 'Japanese American National Museum',
    place: 'janm',
    cover: 'img/places/ireicho-alcove.jpg',
    hook: 'A 25-pound book listing every person of Japanese ancestry incarcerated in World War II. Visitors mark the names with a stamp.',
    timeline: [
      {
        year: '2022', type: 'object', model: 'ireicho', threads: ['camps', 'marks'],
        line: '125,284 names.',
        body: 'A team led by Duncan Ryūken Williams, a USC professor and Buddhist priest, spends years compiling the first complete list. The book is modeled on the kakochō, the “Book of the Past” kept on a temple altar. Ceramic pieces made with soil from 75 former incarceration sites are set into it.',
        images: [
          { src: 'img/places/ireicho.jpg', caption: 'The Ireichō, open on its cradle. Photo: Matsujima, CC BY-SA 4.0' },
          { src: 'img/places/ireicho-alcove.jpg', caption: 'The Ireichō at JANM, with 75 wooden markers. Photo: Matsujima, CC BY-SA 4.0' }
        ]
      },
      {
        year: '2022', type: 'account', threads: ['camps'],
        line: '“That name represents a whole life, a whole family — generations.”',
        body: 'Nan Okada, 85, was sent to Amache at age four. She places a small blue stamp beside the names of her parents, Mikio and Dorothy Fujimoto. Her daughter Jill stamps Nan’s own name.'
      },
      {
        year: '2024', type: 'place',
        line: 'The book goes on the road.',
        body: 'After December 2024 the Ireichō leaves the museum to tour the United States through 2028, so that more names can be stamped.'
      }
    ],
    threads: [
      { title: 'The stamp', text: 'Follow one family to the page where their name is.' },
      { title: 'Counting everyone', text: 'How do you build a list the government never finished?' }
    ],
    visitLabel: 'See',
    visit: ['Shown at JANM, 2022 to 2024', 'Now touring the U.S. through 2028'],
    credit: 'Wikimedia Commons: Matsujima, CC BY-SA 4.0',
    sources: [
      { label: 'JANM, “Ireichō”', url: 'https://www.janm.org/exhibits/ireicho' },
      { label: 'NBC News, “For the 1st time, names of Japanese Americans incarcerated in WWII are collected”', url: 'https://www.nbcnews.com/news/asian-america/1st-time-names-japanese-americans-incarcerated-wwii-collected-families-rcna51499' },
      { label: 'USC Dornsife, “We finally know all their names”', url: 'https://dornsife.usc.edu/news/stories/names-of-japanese-americans-forcibly-imprisoned/' }
    ]
  },

  {
    id: 'barrack',
    name: 'Heart Mountain Barrack',
    kind: 'Museum artifact',
    years: '1942 — present',
    address: 'Japanese American National Museum',
    place: 'janm',
    cover: 'img/places/barrack.jpg',
    hook: 'A piece of a Wyoming camp barrack, taken apart board by board by people once held there, and rebuilt inside the museum.',
    timeline: [
      {
        year: '1984', type: 'person', threads: ['camps'],
        line: 'A former inmate goes back to look.',
        body: 'Bacon Sakatani, held at Heart Mountain as a young teenager, returns to Wyoming and finds the old barracks still standing, reused by homesteaders as houses, barns and sheds. He goes back ten more times to study them.',
        related: 'Fugetsu-Do'
      },
      {
        year: '1994', type: 'object', model: 'barrack', threads: ['camps'],
        line: 'They take it apart board by board.',
        body: 'Museum staff and volunteers, some traveling more than a thousand miles at their own expense, dismantle two barrack fragments in Wyoming and bring them to Los Angeles. The boards still carry their original tar paper.',
        images: [{ src: 'img/places/barrack.jpg', caption: 'The barrack rebuilt at JANM, 2024. Photo: Alexis Doine, CC0' }]
      },
      {
        year: '1994', type: 'account', threads: ['camps'],
        line: 'A family’s number, written on a board.',
        body: 'While taking it apart, Sakatani finds a family number on one of the boards. The group traces it and learns the Mukai family lived in that very barrack. Ron Mukai, whose father Tomo lived there, later speaks at the museum.'
      },
      {
        year: '2027', type: 'place',
        line: 'Due back on view in January 2027.',
        body: 'The barrack stood in the museum’s exhibition “Common Ground” from January 23, 1999 to January 5, 2025. It is due to return on January 23, 2027, when the museum’s pavilion reopens.'
      }
    ],
    threads: [
      { title: 'The number on the board', text: 'From a pencil mark to a living family.' },
      { title: 'After the camps', text: 'Barracks that became barns. What happened to the buildings?' }
    ],
    visitLabel: 'See',
    visit: ['JANM, 100 N. Central Ave.', 'Off view until January 23, 2027'],
    credit: 'Wikimedia Commons: Alexis Doine, CC0',
    sources: [
      { label: 'JANM, “16 Years Later: The Heart Mountain Barracks”', url: 'https://janm.org/events/2010-08-07/16-years-later-heart-mountain-barracks' },
      { label: 'Discover Nikkei, “The Heart Mountain Barracks Project”', url: 'https://discovernikkei.org/en/nikkeialbum/albums/419/?view=list' },
      { label: 'LAist, “JANM reopens January 2027 after two years”', url: 'https://laist.com/news/los-angeles-activities/janm-reopens-january-2027-after-two-years' }
    ]
  },

  {
    id: 'hongwanji',
    name: 'Nishi Hongwanji Temple',
    kind: 'Temple, now museum',
    years: '1925 — present',
    address: 'East First Street at Central Avenue',
    place: 'first-369',
    cover: 'img/places/hongwanji.jpg',
    hook: 'The temple doorstep where Little Tokyo lined up with what it could carry and boarded the buses.',
    timeline: [
      {
        year: '1925', type: 'place',
        line: 'A temple with a gateway from Kyoto.',
        body: 'Built for $250,000 to a design by local architect Edgar Cline, it is the first Buddhist temple building constructed in Los Angeles. Over its Central Avenue entrance is a curved concrete canopy copied from the gateway of the mother temple in Kyoto.',
        images: [
          { src: 'img/places/hongwanji-1955.jpg', caption: 'The temple entrance in 1955. Los Angeles Times / UCLA Library, CC BY 4.0' },
          { src: 'img/places/hongwanji.jpg', caption: 'The same entrance in 2010. Photo: RIBarraza, CC BY-SA 3.0' }
        ]
      },
      {
        year: '1942', type: 'account', threads: ['camps'],
        line: 'Gather in front of the temple. Bring what you can carry.',
        body: 'After Executive Order 9066, Japanese Americans are ordered to assemble here and board buses to the camps. The building stores their belongings through the war. Rev. Julius Goldwater, a Los Angeles-born convert and the temple’s only non-Japanese priest, stays behind to guard it. He drives his own Chrysler to all ten camps, bringing coffee, candy and Buddhist books he printed himself.'
      },
      {
        year: '1945', type: 'place', threads: ['back'],
        line: 'A hostel for people coming home.',
        body: 'The temple reopens and takes in people returning from the camps with nowhere to live.'
      },
      {
        year: '1969', type: 'place',
        line: 'The congregation moves down the street.',
        body: 'A new temple opens at 815 East First Street in November 1969. The old building is sold to the city in 1973 and falls into disrepair.'
      },
      {
        year: '1992', type: 'place', threads: ['back', 'marks'],
        line: 'The museum’s oldest and largest artifact.',
        body: 'Named a Historic-Cultural Monument in 1986, the building reopens in 1992 as the first home of the Japanese American National Museum. Its director today calls it “hallowed ground, a site of conscience.”'
      }
    ],
    threads: [
      { title: 'The doorstep', text: 'One spot on the sidewalk in 1942, and the people who stood on it.' },
      { title: 'Julius Goldwater', text: 'The priest who stayed behind and guarded what his neighbors left.' }
    ],
    visit: ['JANM Historic Building', 'East First St. at N. Central Ave.'],
    credit: 'Wikimedia Commons: RIBarraza, CC BY-SA 3.0',
    sources: [
      { label: 'JANM, “JANM Campus”', url: 'https://janm.org/about/campus' },
      { label: 'Rafu Shimpo, “JANM, LTHS Unveil Plaque in Honor of Historic Building’s 100th Anniversary”', url: 'https://rafu.com/2023/09/janm-lths-unveil-plaque-in-honor-of-historic-buildings-100th-anniversary/' },
      { label: 'National Park Service, “Little Tokyo Historic District”', url: 'https://www.nps.gov/places/little-tokyo-historic-district.htm' }
    ]
  },

  {
    id: 'sei-fujii',
    name: 'Sei Fujii Lantern',
    kind: 'Monument',
    years: '2015 — present',
    address: 'Japanese Village Plaza, Second Street entrance',
    place: 'jvp',
    cover: 'img/places/fujii-lantern.jpg',
    hook: 'A steel lantern a few feet from where gangsters shot the newspaper publisher who went on to overturn California’s Alien Land Law.',
    timeline: [
      {
        year: '1903', type: 'person',
        line: 'A lawyer who is not allowed to practice law.',
        body: 'Born in Yamaguchi Prefecture in 1882, Sei Fujii arrives in Los Angeles in 1903 and graduates from USC’s law school in 1911. Barred from citizenship because he is Japanese, he cannot be licensed.'
      },
      {
        year: '1932', type: 'account',
        line: 'Shot outside his own newspaper.',
        body: 'Fujii publishes the Kashu Mainichi and uses it to campaign for his community. On November 26, 1932, gangsters shoot him and nearly kill him.'
      },
      {
        year: '1942', type: 'place', threads: ['camps'],
        line: 'Arrested by the FBI.',
        body: 'After Pearl Harbor, Fujii is arrested and held at Tuna Canyon, Santa Fe and Lordsburg until 1946.'
      },
      {
        year: '1952', type: 'account',
        line: 'Sei Fujii v. California.',
        body: 'In 1948 Fujii buys a small lot in Los Angeles to test the Alien Land Law, which bars Japanese immigrants from owning land. In April 1952 the California Supreme Court strikes the law down, 4 to 3. He becomes a U.S. citizen in 1954, 51 years after he arrived, and dies 51 days later.'
      },
      {
        year: '2015', type: 'object', model: 'lantern', threads: ['marks'],
        line: 'An eight-foot lantern on the spot.',
        body: 'On August 1, 2015, the Little Tokyo Historical Society dedicates a galvanized steel lantern on the former site of his newspaper. Designer Miles Endo modeled it on a lantern in Fujii’s birthplace, Iwakuni. In 2017 the California Supreme Court grants Fujii a law license, 63 years after his death.',
        images: [
          { src: 'img/places/fujii-lantern.jpg', caption: 'Sei Fujii Memorial Lantern, 2022. Photo: Benoît Prieur, CC0' },
          { src: 'img/places/fujii-plaque.jpg', caption: 'The plaque on the lantern. Photo: Alexis Doine, CC0' }
        ]
      }
    ],
    threads: [
      { title: 'Fifty-one days', text: 'A lifetime of fighting to belong, and seven weeks as a citizen.' },
      { title: 'The license', text: 'A law degree in 1911. A license in 2017.' }
    ],
    visit: ['Japanese Village Plaza', 'Second Street entrance'],
    credit: 'Wikimedia Commons: Benoît Prieur, CC0',
    sources: [
      { label: 'Pacific Citizen, “Little Tokyo Dedicates Sei Fujii Memorial Lantern”', url: 'https://www.pacificcitizen.org/little-tokyo-dedicates-sei-fujii-memorial-lantern/' },
      { label: 'Little Tokyo Historical Society, “Naming Projects”', url: 'https://www.littletokyohs.org/naming-projects-1' },
      { label: 'Cultural News, “Steel Lantern Memorial for Sei Fujii”', url: 'https://www.culturalnews.com/?p=17992' }
    ]
  },

  /* =========================================================
     People and episodes
     ========================================================= */

  {
    id: 'bronzeville',
    name: 'Bronzeville',
    kind: 'Neighborhood',
    years: '1942 — 1950',
    address: '230½ East First Street',
    place: 'first-230',
    hook: 'With its residents incarcerated, Little Tokyo became a Black neighborhood whose all-night clubs put Charlie Parker and Miles Davis on First Street.',
    timeline: [
      {
        year: '1943', type: 'place', threads: ['camps'],
        line: 'Little Tokyo becomes Bronzeville.',
        body: 'Black families and war workers move into the emptied neighborhood, which soon becomes badly overcrowded. Early in 1943 Leonard Christmas opens the Digby Hotel at 506½ E. First St., credited as the district’s first Black business. On October 8 he gives the area its new name.'
      },
      {
        year: '1944', type: 'place',
        line: 'Breakfast clubs that never close.',
        body: 'On September 12, 1944, Gordon Shepphard, a former Hollywood cameraman, opens Shepp’s Playhouse on the site of the prewar Kawafuku restaurant. It is one of Bronzeville’s all-night “breakfast clubs.”'
      },
      {
        year: '1945', type: 'account', threads: ['back'],
        line: 'The neighbors bring flowers.',
        body: 'On March 30, 1945, Kiichi Uyeda opens the first returning Japanese American business in Bronzeville. Black merchants bring flowers to the opening, and he hires both Black and Japanese American clerks.'
      },
      {
        year: '1946', type: 'object', model: 'sax',
        note: 'A 3D model of an alto saxophone, the instrument Parker played. No photograph of the Finale Club performance is known to exist.',
        line: 'Charlie Parker and Miles Davis, on First Street.',
        body: 'In March 1946 Parker plays the Finale Club at 230½ E. First St., with a 19-year-old Miles Davis on trumpet, Joe Albany on piano, Addison Farmer on bass and Chuck Thompson on drums. A radio broadcast survives. It is said to be Davis’s first live recording.',
        images: [{ src: 'img/places/parker-davis-1947.jpg', caption: 'Charlie Parker and Miles Davis in New York, 1947 (not the Finale Club). Photo: William P. Gottlieb, Library of Congress, public domain' }]
      },
      {
        year: '1950', type: 'place', threads: ['taken'],
        line: 'The city clears the block for police headquarters.',
        body: 'Nearly 3,000 people are evicted, more than 2,500 of them Black. Pilgrim House, the community center in the former Union Church, closes on October 16, 1950.'
      },
      {
        year: 'Today', type: 'place', y: 2020, threads: ['marks'],
        line: 'A sign at 230½.',
        body: 'A city sign now stands in front of the former Uyeda Building. It names the Finale Club, calls the place “Little Tokyo/Bronzeville,” and says Parker and Davis performed together there in 1946.'
      }
    ],
    threads: [
      { title: 'The broadcast', text: 'A surviving radio recording from a room that no longer exists. Start with the sound.' },
      { title: 'Two removals', text: 'One neighborhood emptied twice in eight years: 1942, then 1950.' },
      { title: 'The flowers', text: 'Black and Japanese American shopkeepers, side by side, in 1945.' }
    ],
    visit: ['Sign at 230½ East First Street', 'in front of the former Uyeda Building'],
    credit: 'Library of Congress: William P. Gottlieb, public domain',
    sources: [
      { label: 'Densho Encyclopedia, “Little Tokyo / Bronzeville, Los Angeles, California”', url: 'https://encyclopedia.densho.org/Little_Tokyo_/_Bronzeville,_Los_Angeles,_California/' },
      { label: 'Hillary Jenks, Rafu Shimpo, “Bronzeville: The Rise and Fall of Little Tokyo’s Black Community”', url: 'https://rafu.com/2023/03/bronzeville-the-rise-and-fall-of-little-tokyos-black-community/' },
      { label: 'Little Tokyo Historical Society, “The Finale Club”', url: 'https://www.littletokyohs.org/finale-club' },
      { label: 'JACCC, “When Little Tokyo Was Bronzeville”', url: 'https://jaccc.org/learn/when-little-tokyo-was-bronzeville/' }
    ]
  },

  {
    id: 'atomic-cafe',
    name: 'Atomic Cafe',
    kind: 'Diner',
    years: '1946 — 1989',
    address: '422 East First Street',
    place: 'first-422',
    hook: 'A family diner opened by a couple just out of Manzanar, displaced twice, that became the punk canteen of Los Angeles.',
    timeline: [
      {
        year: '1946', type: 'place', threads: ['back'],
        line: 'A diner named for the bomb.',
        body: 'Minoru and Ito “Suzie” Matoba, newly released from Manzanar, open a cafe at 237 E. First St. Minoru picks the name because people will always remember the bomb. The first sign is topped with a mushroom cloud, which he takes down after objections. The name stays.'
      },
      {
        year: '1961', type: 'place', threads: ['taken'],
        line: 'Moved for the police. Moved again for a bank.',
        body: 'In the early 1950s the cafe is displaced by the new police headquarters and moves to San Pedro Street. In 1961 plans for a bank push it out again, to a brick building at First and Alameda.'
      },
      {
        year: '1970s', type: 'object', model: 'jukebox',
        note: 'A 3D model made for the archive. Sources describe the records but not the machine, so its make and look are guesses.',
        line: 'One of the first punk jukeboxes in Los Angeles.',
        body: 'When her father falls ill, Nancy Sekizawa takes over, first in the kitchen. She covers the walls in band posters and fills the jukebox with 45s: oldies, crooners, local punk singles, and Japanese records her father bought at Bunkado. She still has them.',
        images: [{ src: 'img/places/atomic-cafe-window.jpg', caption: 'The Atomic Cafe window, about 1980. Photo: Bibbe Hansen, CC BY 2.5' }]
      },
      {
        year: '1980', type: 'account',
        line: 'A place for “the misfits, the rebels, the undesirables.”',
        body: '“Atomic Nancy,” in kabuki-style punk makeup, crosses the tables on roller skates. Touring bands and local punks fill the red booths, under walls covered in posters.'
      },
      {
        year: '1989', type: 'place',
        line: 'Closed on Thanksgiving Day.',
        body: 'Nancy’s parents close the cafe on Thanksgiving 1989.'
      },
      {
        year: '2015', type: 'place', threads: ['taken', 'marks'],
        line: 'The brick building comes down for a rail station.',
        body: 'The building is demolished in January 2015. The Little Tokyo/Arts District station opens on the site in 2023, with a display about the cafe and some of its salvaged bricks set beside the elevator.'
      }
    ],
    threads: [
      { title: 'The records', text: 'Nancy still has the 45s. Play them.' },
      { title: 'Manzanar to mosh pit', text: 'One family, two generations, the same lunch counter.' },
      { title: 'Three addresses', text: 'A cafe moved by the police, a bank and a train.' }
    ],
    visit: ['Little Tokyo/Arts District Metro station', 'First and Alameda Streets'],
    credit: 'Wikimedia Commons: Bibbe Hansen, CC BY 2.5',
    sources: [
      { label: 'PBS SoCal, “Atomic Cafe and the Old Brick Building in Little Tokyo”', url: 'https://pbssocal.org/shows/departures/atomic-cafe-and-the-old-brick-building-in-little-tokyo' },
      { label: 'LAist, “Remembering the long-lost Atomic Cafe, Little Tokyo’s punk haven”', url: 'https://laist.com/podcasts/off-ramp/remembering-the-long-lost-atomic-cafe-little-tokyos-punk-haven' },
      { label: 'LA Metro, “Honoring the Atomic Cafe at Little Tokyo/Arts District Station”', url: 'https://thesource.metro.net/honoring-the-atomic-cafe-at-little-tokyo-arts-district-station/' }
    ]
  },

  {
    id: 'nisei-week',
    name: 'Nisei Week',
    kind: 'Festival',
    years: '1934 — present',
    address: 'First, Second and San Pedro Streets',
    place: 'lt',
    hook: 'In the pit of the Depression, the American-born generation threw a street festival to bring customers back to their parents’ shops.',
    timeline: [
      {
        year: '1934', type: 'account',
        line: 'Two hundred and fifty people come to dance practice.',
        body: 'On July 31, 1934, the Rafu Shimpo’s English section reports that 250 people turned out to rehearse for the festival’s “Ondo Night.”',
        related: 'Rafu Shimpo'
      },
      {
        year: '1934', type: 'object', model: 'lanterns',
        line: 'They dance in the street, under lanterns.',
        body: 'The first Nisei Week is held in August 1934, chaired by Eiji Tanabe. There is a poster contest, an essay contest, a fashion show and an ondo parade through Little Tokyo. Charlie Chaplin comes. Old photographs show crowds dancing at night beneath strung lanterns.'
      },
      {
        year: '1935', type: 'person',
        line: 'The queen hands the mayor an invitation.',
        body: 'A queen and court are added in the second year. On August 12, 1935, Alice Watanabe, the first queen, in kimono, hands Mayor Frank L. Shaw a scroll inviting him to the festival.',
        images: [{ src: 'img/places/nisei-week-1935.jpg', caption: 'Mayor Frank L. Shaw receives an invitation to Nisei Week, 1935. Los Angeles Daily News / UCLA Library, CC BY 4.0' }]
      },
      {
        year: '1941', type: 'account', threads: ['camps'],
        line: 'The last festival before removal.',
        body: 'The eighth Nisei Week is held in August 1941, with Reiko Inouye as queen. Four months later comes Pearl Harbor.'
      },
      {
        year: '1949', type: 'place', threads: ['back'],
        line: 'The dancing starts again.',
        body: 'The festival resumes in 1949, with Terri Hokoda as queen.'
      },
      {
        year: '2018', type: 'person', threads: ['hands'],
        line: 'She danced in the first one. She choreographs this one at 100.',
        body: 'Fujima Kansuma, born in 1918, danced in the first festival as a teenager and led the parade for decades. In 2018 she choreographs it again, for her hundredth birthday.'
      }
    ],
    threads: [
      { title: 'Fujima Kansuma', text: 'Eighty-four years between her first parade and her hundredth-birthday one.' },
      { title: 'The ondo', text: 'Learn the dance on camera, from the people who teach it.' },
      { title: '1941 and 1949', text: 'The last summer before, the first summer after.' }
    ],
    visit: ['Every August', 'on the streets of Little Tokyo'],
    credit: 'Wikimedia Commons: Los Angeles Daily News / UCLA Library, CC BY 4.0',
    sources: [
      { label: 'Nisei Week Foundation, “About”', url: 'https://niseiweek.org/about' },
      { label: 'Rafu Shimpo, “A Legacy of Classical Japanese Dance from Nisei Week Choreographers”', url: 'https://rafu.com/2026/08/a-legacy-of-classical-japanese-dance-from-nisei-week-choreographers/' },
      { label: 'LAist, “Nisei Week turns 75”', url: 'https://laist.com/news/kpcc-archive/nisei-week-turns-75-the-japanese-festival-s-histor' }
    ]
  },

  {
    id: 'suehiro',
    name: 'Suehiro Cafe',
    kind: 'Restaurant',
    years: '1972 — present',
    address: '337 East First Street, until 2024',
    place: 'first-337',
    hook: 'Two sisters built Little Tokyo’s comfort-food kitchen. Their son lost the storefront when a rail station raised the rent, then signed a lease to come home.',
    timeline: [
      {
        year: '1972', type: 'person',
        line: 'Two sisters who wanted a mahjong parlor.',
        body: 'Junko Suzuki and her sister Yuriko open Suehiro on Second Street. The cook who was meant to be their partner leaves within a year, and banks are reluctant to lend to them. They run it alone.'
      },
      {
        year: '1980s', type: 'place', y: 1988,
        line: 'An invitation to First Street.',
        body: 'In the late 1980s the restaurant moves to 337 E. First St., at the building owners’ invitation.'
      },
      {
        year: '2001', type: 'person', threads: ['hands'],
        line: 'Serve whatever you like to eat yourself.',
        body: 'That was Junko’s rule for the menu. She retires in 2001 and her son Kenji takes over.'
      },
      {
        year: '2023', type: 'account', threads: ['taken'],
        line: 'The rent goes up by a third.',
        body: 'As a new Metro station takes shape nearby, the rent rises more than 30 percent. Kenji says his rent checks went uncashed, and then non-payment was cited against him. An eviction case is filed that spring. At a rally in December, the speakers include Nancy Sekizawa of the Atomic Cafe.',
        related: 'Atomic Cafe'
      },
      {
        year: '2024', type: 'object', model: 'sampuru', threads: ['taken'],
        note: 'A 3D model made for the archive. Sources say the plastic food models from the window were saved, but do not describe them, so the dishes here are guesses.',
        line: 'One wooden booth, the lunch board, and the plastic food from the window.',
        body: 'The last meals on First Street are served on January 9, 2024. Kenji carries three things to the new restaurant at 400 Main Street: the lunch board, one original wooden booth, and the plastic food models from the front window. A mural of his mother and aunt hangs there. He says he asks it every day not to let him quit.'
      },
      {
        year: '2026', type: 'place', threads: ['back'],
        line: 'Coming home.',
        body: 'In May 2026 Suehiro signs a lease to return to Little Tokyo, in the Little Tokyo Service Center’s First Street North development, which includes 248 affordable apartments.'
      }
    ],
    threads: [
      { title: 'What he carried', text: 'A booth, a lunch board and plastic food. An eviction told in three objects.' },
      { title: 'The mural', text: 'A son talking to a painting of his mother.' },
      { title: 'The return', text: 'Follow the move home as it happens.' }
    ],
    visit: ['400 Main Street, Los Angeles', 'Returning to Judge John Aiso Street'],
    credit: 'No open-licensed photograph was found.',
    sources: [
      { label: 'LAist, “What the displacement of a storied restaurant means for Little Tokyo”', url: 'https://laist.com/news/food/suehiro-what-the-displacement-of-a-storied-restaurant-means-for-little-tokyo' },
      { label: 'Rafu Shimpo, “Suehiro’s ‘Last Day’ Rally on Jan. 16”', url: 'https://rafu.com/2024/01/suehiros-last-day-rally-on-jan-16/' },
      { label: 'Rafu Shimpo, “Suehiro Cafe: A Beloved Legacy Business Finds a New Home in DTLA”', url: 'https://rafu.com/2024/09/suehiro-cafe-a-beloved-legacy-business-finds-a-new-home-in-dtla/' },
      { label: 'Rafu Shimpo, “Suehiro Is Coming Home to Little Tokyo”', url: 'https://rafu.com/2026/05/suehiro-is-coming-home-to-little-tokyo/' }
    ]
  },

  {
    id: 'sun-building',
    name: 'Sun Building',
    kind: 'Building',
    years: '1970 — 1976',
    address: 'Weller Street',
    place: 'weller',
    hook: 'Young activists tried to stop a hotel with a banner and a war-movie march. They lost the building, and went on to lead the redress movement.',
    timeline: [
      {
        year: '1970', type: 'place', threads: ['taken'],
        line: 'The city draws a line around Little Tokyo.',
        body: 'The Community Redevelopment Agency adopts the Little Tokyo Project, covering the blocks between Los Angeles, Alameda and Third Streets.'
      },
      {
        year: '1973', type: 'person',
        line: 'Who was inside.',
        body: 'The Sun Building is three storeys of brick: a social service office, the JACL, a center for elderly pioneers, and teachers of calligraphy, flower arranging and dance. Residents and young activists, among them Jim Matsuoka, Mo Nishida and Mike Murase, form the Little Tokyo People’s Rights Organization to fight the evictions.'
      },
      {
        year: '1974', type: 'object', model: 'banner', threads: ['taken'],
        note: 'A 3D model made for the archive. Sources describe a very large “Save Little Tokyo” banner unrolled from a rooftop. Its lettering and size here are guesses.',
        line: 'Save Little Tokyo.',
        body: 'As limousines arrive for the new hotel’s ceremony, protesters ring the lot and blast “Colonel Bogey’s March” from a rooftop, a jab at the builder’s wartime history. Their kit: picket signs, lapel badges, and one very large banner unrolled down the side of a building.'
      },
      {
        year: '1976', type: 'account', threads: ['taken'],
        line: 'Raided at four in the morning.',
        body: 'A meeting of a couple hundred people votes to occupy the building as a community center. When it is raided, around 4 a.m., only two people are inside. An old-timer knocks on Mo Nishida’s door to tell him the building is gone.'
      },
      {
        year: '1980', type: 'person', threads: ['back'],
        line: 'The organizers keep going.',
        body: 'The Little Tokyo Service Center is founded in 1979 and 1980. When the People’s Rights Organization dissolves in 1980, its members help launch the National Coalition for Redress/Reparations.'
      },
      {
        year: 'Today', type: 'place', y: 2025,
        line: 'What stands there now.',
        body: 'Weller Court and a hotel cover the site of the Sun Building and the Sun Hotel.',
        images: [{ src: 'img/places/weller-court-2025.jpg', caption: 'Weller Court, 2025. Photo: Alexis Doine, CC0' }]
      }
    ],
    threads: [
      { title: 'The picture of ten picketers', text: 'A well-known photograph the archive has not found. Find it, and the people in it.' },
      { title: 'From eviction to redress', text: 'How losing a building trained a movement.' }
    ],
    visit: ['Weller Court', 'Astronaut Ellison S. Onizuka St.'],
    credit: 'Wikimedia Commons: Alexis Doine, CC0',
    sources: [
      { label: 'PBS SoCal, “Three Waves of Little Tokyo Redevelopment”', url: 'https://pbssocal.org/shows/departures/three-waves-of-little-tokyo-redevelopment' },
      { label: 'Densho, Jim Matsuoka interview, segment 37', url: 'https://ddr.densho.org/media/ddr-densho-1000/ddr-densho-1000-281-37-transcript-569da95780.htm' },
      { label: 'Densho, Mo Nishida interview II, segment 5', url: 'https://ddr.densho.org/media/ddr-densho-1000/ddr-densho-1000-382-5-transcript-87a178a20d.htm' },
      { label: 'Densho, Mike Murase interview II, segment 14', url: 'https://ddr.densho.org/media/ddr-densho-1000/ddr-densho-1000-526-14-transcript-35255c7d26.htm' }
    ]
  },

  { id: 'koyasan', name: 'Koyasan Buddhist Temple', kind: 'Temple', forthcoming: true },
  { id: 'heart-mountain', name: 'The road to Heart Mountain', kind: 'Account', forthcoming: true }
];
