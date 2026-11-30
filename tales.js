/*
  Little Tokyo Archive — staged stories.
  Every story in stories.js can be played as a story: the archive walks through
  its objects in order, one beat at a time. A story listed here gets a hand-built
  sequence instead, with its own wording and something to do.

  A beat:
    item  — the object to bring forward (ids are "<story id>-<moment number>")
    line  — the one sentence on screen
    body  — optional smaller text under it
    hint  — optional instruction, shown small
    pose  — optional [turn, tilt] for the object, in radians
    act   — 'open' (take the model apart by dragging), 'apart' (leave it in pieces),
            'close' (put it back), 'look' (look through the camera's ground glass),
            'stamp' (each click places one stamp, up to `count`)
    close — true to move in on the model's marked point and hold it still
    zoom  — how far to move in (1 is the usual size)
    stamps — how many stamps the book shows on this beat
*/
window.TALES = {

  'toyo-miyatake': {
    title: 'The secret camera',
    beats: [
      {
        item: 'toyo-miyatake-3', pose: [-.55, .2],
        line: 'Manzanar, 1942. A wooden box.',
        body: 'Cameras are banned for the people held here. Toyo Miyatake, a photographer from Little Tokyo, is one of them.'
      },
      {
        item: 'toyo-miyatake-3', pose: [-.75, .3], act: 'open',
        line: '“I snuck in a lens and some film holders.”',
        body: 'His son Archie remembered him saying it.',
        hint: 'Drag to take it apart'
      },
      {
        item: 'toyo-miyatake-3', pose: [-.45, .15], act: 'close',
        line: 'A carpenter builds a box around them.',
        body: 'That was the plan: a lens, film holders and a plain wooden box. A secret camera.'
      },
      {
        item: 'toyo-miyatake-3', act: 'look',
        line: 'Look through it.',
        body: 'On the glass at the back of a camera like this, the world appears upside down. Later the camp director lets him shoot in the open, and he becomes Manzanar’s photographer.',
        hint: 'Drag to look around'
      },
      {
        item: 'toyo-miyatake-6', pose: [.3, .1],
        line: 'Eighteen thousand negatives.',
        body: 'Toyo dies in 1979. His son Archie keeps the Manzanar photographs in front of students, and opens more than 18,500 negatives and contact prints for a 1983 book on Little Tokyo.'
      },
      {
        item: 'toyo-miyatake-8',
        line: 'His son, on a milk crate, photographing First Street.',
        body: '2001. The picture was taken by Brian Kito of Fugetsu-Do.'
      },
      {
        item: 'toyo-miyatake-9', pose: [.4, .3],
        line: 'Thanked with a piece of barbed wire.',
        body: 'In 2004, when the Manzanar Interpretive Center opens, Archie and his wife Take are honored with a length of wire from the camp where they met.'
      },
      {
        item: 'toyo-miyatake-11',
        line: 'A hundred years. Twelve photographs.',
        body: 'In 2023 the studio turns 100. Toyo’s grandson Alan hangs the prints himself.'
      }
    ]
  },

  'ireicho': {
    title: 'The stamp',
    beats: [
      {
        item: 'ireicho-1', pose: [-.3, .1],
        line: 'A book of 125,284 names.',
        body: 'Every person of Japanese ancestry incarcerated in World War II, on one list for the first time. The book weighs 25 pounds.'
      },
      {
        item: 'ireicho-1-2',
        line: 'It is modeled on a temple book.',
        body: 'The kakochō, the “Book of the Past,” is kept on a temple altar. Ceramic pieces made with soil from 75 former incarceration sites are set into this one.'
      },
      {
        item: 'ireicho-2',
        line: '“That name represents a whole life, a whole family — generations.”',
        body: 'Nan Okada is 85. She was sent to Amache when she was four. Visitors mark names in the book with a small blue stamp.'
      },
      {
        item: 'ireicho-1', pose: [0, .52], zoom: 4.3, close: true, act: 'stamp', count: 2,
        line: 'Mikio Fujimoto. Dorothy Fujimoto.',
        body: 'Her parents. She places a stamp beside each name. This page is drawn for the archive: these two names are real, and the others are left as lines.',
        hint: 'Click to place a stamp'
      },
      {
        item: 'ireicho-1', pose: [0, .52], zoom: 4.3, close: true, stamps: 3,
        line: 'Then her daughter Jill stamps a third name: Nan’s own.'
      },
      {
        item: 'ireicho-3',
        line: 'The book is on the road.',
        body: 'After December 2024 the Ireichō leaves the museum to tour the United States through 2028, so that more names can be stamped.'
      }
    ]
  },

  'barrack': {
    title: 'Board by board',
    beats: [
      {
        item: 'barrack-1',
        line: '1984. A former inmate goes back to look.',
        body: 'Bacon Sakatani was held at Heart Mountain, Wyoming, as a young teenager. He finds the old barracks still standing, reused by homesteaders as houses, barns and sheds. He goes back ten more times.'
      },
      {
        item: 'barrack-2', pose: [-.25, .1],
        line: 'This is a piece of one.',
        body: 'In 1994, museum staff and volunteers go to Wyoming for two barrack fragments. Some travel more than a thousand miles at their own expense.'
      },
      {
        item: 'barrack-2', pose: [.55, -.02], zoom: .86, act: 'open',
        line: 'They take it apart board by board.',
        body: 'The boards still carry their original tar paper.',
        hint: 'Drag to take it apart'
      },
      {
        item: 'barrack-2', pose: [.55, -.12], zoom: 2.7, close: true, act: 'apart',
        line: 'On one board, a family’s number.',
        body: 'Sakatani finds it while the barrack is coming apart. The marks here are drawn for the archive. The number itself is not reproduced.'
      },
      {
        item: 'barrack-3',
        line: 'The number leads to the Mukai family.',
        body: 'The group traces it and learns the Mukais lived in that very barrack. Ron Mukai, whose father Tomo lived there, later speaks at the museum.'
      },
      {
        item: 'barrack-2', pose: [-.35, .12], act: 'close',
        line: 'Rebuilt inside the museum.',
        body: 'The boards go to Los Angeles. The barrack stands in the exhibition “Common Ground” from January 23, 1999 to January 5, 2025.'
      },
      {
        item: 'barrack-2-2',
        line: 'Due back on view January 23, 2027.',
        body: 'That is when the museum’s pavilion reopens. This photograph shows the barrack at the museum in 2024.'
      }
    ]
  }

};
