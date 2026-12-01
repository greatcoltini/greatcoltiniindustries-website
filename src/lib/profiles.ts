// Public profiles, verified 2026-09-28 (Bluesky 2026-09-29). `npm run test:links`
// checks these URLs; scripts/poll-updates.mjs reads the Bluesky handle from here.
export const profiles = [
  { label: 'GitHub', url: 'https://github.com/greatcoltini' },
  {
    label: 'Steam Workshop',
    url: 'https://steamcommunity.com/profiles/76561198038365196/myworkshopfiles/',
  },
  {
    label: 'Bluesky',
    url: 'https://bsky.app/profile/greatcoltiniinc.bsky.social',
  },
];

// The League of Legends account on the About rank card. scripts/poll-updates.mjs
// reads the region and Riot ID from this URL.
export const leagueProfile = {
  url: 'https://op.gg/lol/summoners/na/LoneSurvivorsDev-002',
};
