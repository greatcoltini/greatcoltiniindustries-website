# GreatColtini Industries

Colton Donkersgoed’s personal portfolio, built around a single scrolling page with bold cobalt typography, original artwork, alternating game features, and an illustrated project collage. Built with Astro, TypeScript, typed Markdown collections, and CSS. All navigation and project content work without JavaScript.

Canonical domain: **greatcoltiniindustries.com**

Repository: https://github.com/greatcoltini/greatcoltiniindustries-website

## Development

Requires Node.js 24 or later.

```sh
npm ci
npm run dev
```

## Verification

```sh
npm run build
npx playwright install
npm test
npm run test:links
```

The production build type-checks Astro and verifies generated pages, internal links, anchors, assets, and metadata. Browser tests cover responsive navigation, accessibility, reduced motion, no JavaScript, text enlargement, and deferred video. The local test matrix includes Edge; CI uses Chromium, Firefox, and WebKit.

## Content

Add or edit Markdown files in `src/content/projects/`. The schema is in `src/content.config.ts`. The filename becomes the `/projects/<slug>/` URL. Set `category` to `games`, `apps`, or `mods`; mods include `hostGame`. `order` controls display order. Frontmatter provides the summary, overview paragraphs, availability, artwork, features, technology, and verified actions; Markdown provides development notes. Availability describes publication status, not a promise of current mod compatibility. The optional `listingName` preserves an original Workshop title while the display name stays consistent.

Keep a `## Development` heading because detail pages link to it. Development notes can link to related projects with ordinary Markdown links, such as `/projects/deconstructor/`. Use project-owned artwork and accurate alt text. External actions are optional: do not infer publication from local source files. Test public links with `npm run test:links` and manually verify the publisher and destination before adding them.

Fonts are self-hosted through Fontsource. Astro generates responsive WebP images. The local gameplay video loads only on request and never autoplays.

See [deployment](docs/deployment.md), [asset sources](docs/assets.md), and [verification](docs/verification.md).

The header theme toggle cycles System, Light, and Dark, and shows the current mode. System follows the browser's light/dark preference. Explicit Light or Dark choices are saved locally; returning to System clears that override. Without JavaScript the toggle is hidden and System styling still applies.

The mod group display order follows Colton's requested popularity order: Meccha Chameleon, R.E.P.O., Valheim, Necesse. It is curated in `src/lib/mod-groups.ts`; no live or inferred download totals are displayed.

Project galleries use optional `screenshots` frontmatter entries, each with an `image` path, descriptive `alt`, and a `caption`. Store originals in `src/assets/screenshots/`. Astro creates responsive WebP thumbnails and larger linked images; galleries show up to six screenshots, and a native disclosure holds any beyond that. Portrait phone captures use a compact multi-column grid. With JavaScript, an accessible dialog adds Previous/Next, captions, arrow keys, Escape, and focus return. Without JavaScript, links open the images directly and browser Back works. Preserve authentic screenshots and record their provenance in `docs/assets.md`.

Set `pixelArt: true` on a project whose artwork is blocky pixel art, such as Minecraft Enderman's 256px Thunderstore icon. The site and its social card then enlarge it with hard pixel edges instead of blurring it.

The home page is the only section page. `/games/`, `/apps/`, `/mods/`, and `/about/` are meta-refresh redirects to the matching home sections, configured in `astro.config.mjs`. Game pages end with a cobalt band that repeats their first action, such as Wishlist on Steam. Each project page then links to related projects: other mods for the same game, otherwise the rest of its category.

## Road to launch

Before a game releases, an optional `roadmap` list shows its progress. The steps fill the game page's closing band, the page's section links gain Road to launch, and the home page and project hero show the step marked `next`. Each step has a `title` and a `status` of `done`, `next` (at most one), or `planned`. `when` is free text, so both `31 Jul 2026` and `Q1 2027` work. Give each completed step a public source `url`. Record only verified dates and plans the developer has confirmed. Remove the list once the game launches.

```yaml
roadmap:
  - title: Announced, with its Steam page
    when: 31 Jul 2026
    status: done
    url: https://steamcommunity.com/games/3629280/announcements/detail/715660216997250635
  - title: Public demo
    status: next
  - title: Launch on Steam
    when: Q1 2027
    status: planned
```

## Games in progress

Games in development that do not have a project page yet are listed in `src/lib/in-progress.ts`. They appear under the featured games on the home page as numbered In development cards, with a link to the dev log. Each needs a `title`; add a one-line `summary` once there is something public to say. While the list is empty, as it is now, the block is not shown. When a game has artwork and an overview, give it a Markdown file in `src/content/projects/` and take it off this list.

Spin & Delve and The Last Dry House moved to project pages this way. A game in development is a project like any other: `order` puts it first in the Games section, and `availability` says Coming soon. The eyebrow, image caption and second paragraph of each home page feature are in the `features` map at the top of `src/pages/index.astro`, keyed by the project's filename; a game without an entry there still gets a feature from its own artwork and summary. Add a store link only once the store page is public.

Profile links for the About section and footer live in `src/lib/profiles.ts`; `npm run test:links` checks them with the project links.

Social cards are generated from project titles and original artwork by `scripts/generate-social-images.mjs` during dev/build. The generated `public/social/` directory is ignored by Git; it is included in the published build. Each project has its own Open Graph and large Twitter preview.

## Project changelogs

Add an optional `updates` list to a project's Markdown frontmatter. The sidebar appears when this list, or the polled feed below, has entries for the project. It sits beside the project body at widths of 1200px and above, and follows Development on smaller screens. The Updates section link takes visitors directly to it. The newest entry starts expanded; older entries use native disclosures that work without JavaScript.

Each entry needs a unique stable `id`, ISO date (quoted `YYYY-MM-DD`), title, and one or more change notes. Version and public source URL are optional, so this also supports unversioned development updates for local apps. Dates sort newest first; write same-day entries newest first. An entry can be shared as `/projects/lone-survivors/#update-v1-2-10`.

Example from Lone Survivors (edit the values for a new release):

```yaml
updates:
  - id: v1-2-10
    date: '2026-08-10'
    version: '1.2.10'
    title: Queen Bee
    changes:
      - Added the Queen Bee boss to late Grasslands Endless runs.
      - Defeating her unlocks the Royal Apiary weapon.
```

Commit and push to `main` to publish through the existing deployment workflow. Never derive public release dates or versions from local files.

### Automatic updates

`scripts/poll-updates.mjs` (`npm run poll`) reads each project's public changelog and saves it to `src/data/updates.json`. The source comes from the project's action link: Steam store pages use Steam news, Workshop items use their Change Notes page, and Thunderstore packages use their changelog. Spoiler-tagged text in Steam posts is dropped. It also saves the 12 newest posts from the Bluesky account in `src/lib/profiles.ts`, through Bluesky's public API, leaving out reposts and replies. Each post's first picture, video thumbnail, or link-card image is saved to `src/assets/devlog/`, so the site serves it itself; images of posts that drop out of the newest 12 are removed. The `Poll project updates` workflow runs it every six hours, commits the data and images only when something changed, and then starts the deploy workflow. A source that fails keeps its last saved entries.

The About section's League of Legends card is filled the same way: the poller reads the Solo/Duo rank of the account in `leagueProfile` (`src/lib/profiles.ts`) from OP.GG's public data server, which needs no key. It also saves the season peak, the Grandmaster and Challenger LP cutoffs (refreshed at most daily), and one LP reading for each day the rank moved, kept for 45 days. OP.GG returns only a few past readings, so the 30-day chart fills in as the poller runs. The card is hidden while that account is unranked.

Curated `updates` entries stay the history. Polled releases dated on or after the newest curated entry, and not already covered by it, are added automatically until you curate them. An entry counts as covered when its `url` points at the same Steam post or Workshop note. Steam news posts that are not patch notes stay out of changelogs and appear only in the dev log.

Scheduled workflows in public repositories pause after 60 days without repository activity. Re-enable it from the Actions tab if that happens.

### Dev log

The header's Dev log button opens a sidebar with the newest entries from every project. Without JavaScript it links to `/devlog/`, which lists everything by month. The home page shows the newest entry under the hero. Everything comes from the changelogs above, so there is nothing separate to maintain. To post work in progress, add an `updates` entry without a `url` to that project; it shows as a dev note. A Steam news post that names another project, such as the Kingdom TD announcement on the Lone Survivors page, is credited to that project. A Bluesky post is credited to the first project it names, ignoring spacing and punctuation so `KingdomTD` and `#LoneSurvivors` count; a post that names none appears as studio news. Bluesky posts appear only in the dev log, never in project changelogs. Each shows its picture, video, or link card; videos and pictures open the post on Bluesky, and link cards open their page. Saved Steam links point at each post's announcement page on the Steam Community.

The same entries are published as an RSS feed at `/devlog/rss.xml`. Every page advertises it to feed readers, and the dev log panel and page link to it. News and Bluesky items link to their original post; changelog entries link to the project page.
