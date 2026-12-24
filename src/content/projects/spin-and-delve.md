---
title: 'Spin & Delve'
category: games
summary: Spin for gear, then watch your hero delve alone.
artwork: ../../assets/spin-and-delve.png
artworkAlt: 'Spin & Delve cover: a hooded delver beside a stone slot machine showing three swords in a line, blocking a blast of fire from a red-robed mage.'
order: 1
tech: [JavaScript, Electron]
features:
  - title: Spin for your gear
    description: Every delve starts at a 3×3 slot machine by the dungeon door. Three in a line is gear for this delve, and eight lines can pay on one pull.
  - title: It plays while you work
    description: Dock the game as a slim strip along the bottom of your Windows desktop. Once the Auto-Delver is yours, it pulls the lever and sends your hero back in.
  - title: Die, sell, upgrade, go deeper
    description: Spend your gold in the village, hire more heroes, fit Machine Hearts that change the rules of the reels, and grow a skill map of over 200 skills.
screenshots:
  - image: ../../assets/screenshots/spin-and-delve-1.png
    alt: 'The game docked as a strip along the bottom of a desktop, under a terminal and a calendar.'
    caption: 'Docked along the bottom of the desktop while you work.'
  - image: ../../assets/screenshots/spin-and-delve-2.png
    alt: 'The slot machine with two lines of three won and the words Double Line.'
    caption: 'The machine pays out: two lines on one pull.'
  - image: ../../assets/screenshots/spin-and-delve-3.png
    alt: 'A first-person fight against a Cave Bat, with a sword line adding attack.'
    caption: 'The Delver’s first fight, with the sword the machine dealt.'
  - image: ../../assets/screenshots/spin-and-delve-4.png
    alt: 'The Berserker fights the Mad King, a crowned boss, in a red-lit hall.'
    caption: 'The Berserker against the Mad King.'
  - image: ../../assets/screenshots/spin-and-delve-5.png
    alt: 'The skill tree, a map of connected skill icons in several branches.'
    caption: 'The skill tree, with every skill on one map.'
  - image: ../../assets/screenshots/spin-and-delve-6.png
    alt: 'The Tavern, with six heroes for hire and the Berserker’s class skills.'
    caption: 'Hire heroes in the Tavern and spend their class points.'
overviewTitle: 'Spin for your gear. Then delve.'
overview:
  - 'Every delve starts at a 3×3 slot machine by the dungeon door. Three in a line is gear for this delve: a sword, a shield, swift boots, a fire bomb. Then your hero walks in alone, and you watch through their eyes as they fight down the floors until something stops them.'
  - 'Your hero comes back with gold and loot. Spend it in the village, where each shop is a room you walk into. When a life has gone as deep as it will, retire it and start another: Renown makes every later life stronger, and the dungeon changes to answer it.'
availability:
  label: 'Coming soon'
  platform: 'Windows · Steam'
  detail: 'The Steam page is not live yet. A link will go here when it is.'
updates:
  - id: '2026-11-28-trinkets-at-the-jeweller'
    date: '2026-11-28'
    title: 'Try a trinket before you wear it'
    changes:
      - 'At the Jeweller’s, click a trinket to select it and see every stat it would change. A second click puts it on.'
      - 'A clear-out tray sells every trinket in the case below a rarity you choose. It always asks twice, and what you are wearing is never sold.'
      - 'An open secret room shows gold rims on everything you can click.'
      - 'Every Chronicle icon is drawn at one size, and a book too long for the wall scrolls.'
  - id: '2026-11-27-deep-biomes-techniques-music'
    date: '2026-11-27'
    title: 'Three more deep biomes, hero techniques, and music'
    changes:
      - 'Three deep biomes are built: Hollow Manor on floors 71 to 80, Ash Town on floors 91 to 100, and the Chess Hall on floors 101 to 110.'
      - 'The Berserker, Wizard, Prospector and Delver each get techniques of their own, with a screen for them.'
      - 'The hub and every biome now have music of their own.'
      - 'The desktop window can dock to any edge of any screen, float, narrow, or tuck away to a thin bar that still shows the fight.'
      - 'A dodged blow shows as a sidestep, not a shield block.'
  - id: '2026-11-26-below-floor-50'
    date: '2026-11-26'
    title: 'The dungeon below floor 50'
    changes:
      - 'Past floor 50, each stretch of ten floors can be a deep biome of its own. The first are the Buried Street on floors 51 to 60 and the Peat Bog on floors 61 to 70.'
      - 'Further down: the Glass Nave on floors 111 to 120, the Drowned Harbour on 121 to 130, the Leviathan’s Bones on 131 to 140, and the Red Below on 141 to 150.'
      - 'The Overgrown Deep, a forest under a dark canopy, is in too.'
      - 'Each biome has its own stair and its own secret.'
  - id: '2026-11-25-oaths-and-new-skills'
    date: '2026-11-25'
    title: 'Oaths, 46 new skills, and a free Auto-Delver'
    changes:
      - 'Oaths: every skill branch gets a pair of vows beside its keystone, such as Blade or Powder and Greed or Poverty. You can own both, but only one of a pair is sworn.'
      - 'Twenty new Edge, Ward and Descent skills, and twenty-six new Works, Purse, Clockwork and Lore skills. Every skill now has its own icon.'
      - 'Sword lines reforge your hero’s weapon: Tempered at one line, Heartforged at two.'
      - 'The Auto-Delver is yours for free after your second delve.'
      - 'A Secrets book in the Chronicle keeps the spoils of the deep rooms.'
  - id: '2026-11-24-the-dungeon-stirs'
    date: '2026-11-24'
    title: 'The dungeon stirs when you retire'
    changes:
      - 'Each time a delver retires, the dungeon changes for good: champions fight with a trait and are named for it, newcomers move into each biome, rivals take the boss floors, and rare wanderers roam.'
      - 'Two biomes emerge as delvers retire. The Foundry can take the Old Keep’s place, and the Flooded Cistern can take the Catacombs’.'
      - 'Retiring has its own moment.'
      - 'Each hero class has reel symbols and fight rules of its own.'
      - 'Steam achievements and cloud saves are in.'
---

## Development

Spin & Delve is an idle dungeon crawler built in JavaScript, with an Electron shell that docks it as a strip along the bottom of the Windows desktop, above your other windows.

The slot machine is a game mechanic. It pays out in gear and in-game gold. There is no real money in or out of the game, nothing to buy inside it, and no ads. What the optional leaderboard and Feedback button store is in the [privacy policy](/projects/spin-and-delve/privacy/).

Most of the art was generated with an AI image tool from written briefs and then cut to pixel art by scripts, and the code and text were written with AI assistance. Some art still comes from free CC0 packs, by LuizMelo, Luis Zuno (ansimuz), the Dungeon Crawl Stone Soup team and karsiori. The music was made with an AI music tool, and the sound effects are synthesised by the game's own code.
