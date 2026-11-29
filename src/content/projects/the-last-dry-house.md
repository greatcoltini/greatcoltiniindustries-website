---
title: The Last Dry House
category: games
summary: Strangers climb out of the flood and knock. Some of them don't know they drowned.
artwork: ../../assets/the-last-dry-house.jpg
artworkAlt: 'The Last Dry House cover: a pale, wet-haired man looks in through the little window of a wooden door, one hand on the sill.'
order: 2
tech: [Godot, GDScript]
features:
  - title: Ask them anything
    description: Open the little window in the door and type whatever you want to ask. Every stranger answers in their own words, out of their own life.
  - title: Check it against the radio
    description: Every night the emergency broadcast says what has changed. The Drowned never heard it, but the living get things wrong too. One answer never settles it.
  - title: Every answer costs someone
    description: There are four beds. Let one of the Drowned in, and by morning someone in the house is gone. Turn a survivor away, and the radio reads their name with the dead.
links:
  - label: Wishlist on Steam
    url: https://store.steampowered.com/app/5462010/The_Last_Dry_House/
screenshots:
  - image: ../../assets/screenshots/the-last-dry-house-1.jpg
    alt: 'A man at the door window answers a typed question about the Miller Road bridge.'
    caption: 'Ask a stranger anything through the window in the door.'
  - image: ../../assets/screenshots/the-last-dry-house-2.jpg
    alt: 'A drowned figure presses against the door window above a Hold the Door meter.'
    caption: 'Hold the door when something tries to break it down.'
  - image: ../../assets/screenshots/the-last-dry-house-3.jpg
    alt: 'The notebook, with notes from the radio and a page on Charles Fogle.'
    caption: 'The notebook keeps what the radio said and what each stranger told you.'
  - image: ../../assets/screenshots/the-last-dry-house-4.jpg
    alt: 'A hunched figure stands in the living room, with a prompt to hide.'
    caption: 'When it gets in, hide.'
  - image: ../../assets/screenshots/the-last-dry-house-5.jpg
    alt: 'The radio tuned to WHVL 1340, with the emergency broadcast written out.'
    caption: 'The emergency broadcast says what has changed tonight.'
  - image: ../../assets/screenshots/the-last-dry-house-6.jpg
    alt: 'A guest walks to the front door as a voice outside calls her by name.'
    caption: 'A voice outside calls a guest to the door by name.'
overviewTitle: 'The last dry ground for miles'
overview:
  - 'October 1999. The Harlow dam failed Sunday night. By Tuesday the water has the town, the roads and the bridges, and your farmhouse on the hill is the last dry ground for miles. After dark, people walk up out of the flood and knock.'
  - 'Some of them are survivors. Some of them are the Drowned. They have a dead neighbour’s face and remember all of that neighbour’s life, up to the moment the water closed over them. Nothing after. They don’t know they’re dead.'
  - 'Keep the generator cranked or the lock on the door lets go. Walk the dark house and question your guests. Write down what they tell you, and decide who sleeps under your roof.'
availability:
  label: 'Coming soon · 2027'
  platform: 'Windows · Steam'
updates:
  - id: '2026-11-21-a-voice-for-every-stranger'
    date: '2026-11-21'
    title: 'A voice for every stranger'
    changes:
      - 'Every stranger now speaks in a voice of their own, and no two share one.'
      - 'Each voice is synthesized on your PC, modeled on a short public-domain clip of a LibriVox reader. The readers are credited, and had no part in the game.'
  - id: '2026-11-14-time-for-your-guests'
    date: '2026-11-14'
    title: 'More time for the guests inside'
    changes:
      - 'From night 2, you can ask a guest inside for the license they never showed you at the door.'
      - 'After you let someone in, there is a quiet spell before the next stranger starts up the hill, so there is time to talk to the people inside.'
      - 'The night after a guest is found drowned now opens by saying so: one of your guests did it.'
      - 'The flashlight shines as often as you like, and the lamp oil meter is off the screen.'
      - 'The wet footprints are bare feet now.'
  - id: '2026-11-09-playtest-fixes'
    date: '2026-11-09'
    title: 'Fixes from the playtest'
    changes:
      - 'Continue brings back the same cast the run rolled, so a guest you vetted can’t come back as someone else.'
      - 'On a slow machine the game now says so, and no longer cuts off a reply that is already being written.'
      - 'The notebook, the end card and the radio fit a 1280×720 window.'
      - 'You stay inside the house when the front door stands open.'
  - id: '2026-10-25-dial-the-den-phone'
    date: '2026-10-25'
    title: 'Dial the den phone yourself'
    changes:
      - 'From night 3, pick up the den phone to a dial tone and a keypad, and dial the number a stranger gave you. It’s on their page in the notebook.'
      - 'Once someone picks up, the call is a conversation like the one at the door: type or say what you want to ask, three questions a call.'
      - 'At the door, you can only ask about radio news you wrote down in the notebook.'
      - 'The suggested lines change with every line, and never offer something you’ve already said.'
---

## Development

The Last Dry House is a PS1-style horror game built in Godot: a farmhouse in a storm, with the flood at the foot of the hill and a town going dark across the water.

The strangers' words are written as you play by a small AI language model running offline on your own graphics card, and every voice, the radio's included, is synthesized speech. The game decides who is Drowned, what each person knows and every clue; the model only puts it into words. Some marketing materials and artwork are AI generated. The full disclosure is on the game's Steam page.
