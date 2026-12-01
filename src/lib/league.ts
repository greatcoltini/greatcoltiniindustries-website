import type { ImageMetadata } from 'astro';
import polledData from '../data/updates.json';
import { leagueProfile } from './profiles';
import { formatDate } from './updates';

// Written by scripts/poll-updates.mjs from OP.GG's public data server.
interface Standing {
  tier: string;
  division: number;
  lp: number;
}
interface LeagueData {
  riotId: string;
  region: string;
  /** Missing until the account is placed in Solo/Duo. */
  solo?: Standing & { wins: number; losses: number };
  /** The best rank this season. */
  peak?: Standing;
  /** LP needed for Grandmaster and Challenger, refreshed at most daily. */
  cutoffs?: { date: string; grandmaster?: number; challenger?: number };
  /** One standing per UTC day on which the rank moved, oldest first. */
  history?: (Standing & { date: string })[];
}

const { league } = polledData as { league?: LeagueData };

const colors: Record<string, string> = {
  IRON: '#b5aaa6',
  BRONZE: '#cf8a5b',
  SILVER: '#b3b8bd',
  GOLD: '#e8bd5a',
  PLATINUM: '#5fc9c0',
  EMERALD: '#4fd08a',
  DIAMOND: '#8fa8ff',
  MASTER: '#cf8cf5',
  GRANDMASTER: '#ff8a80',
  CHALLENGER: '#f4d58a',
};
const tiers = Object.keys(colors);
const numerals = ['I', 'II', 'III', 'IV'];
const masterAt = tiers.indexOf('MASTER');
// Master and above share one LP ladder with no divisions.
const isApex = (tier: string) => tiers.indexOf(tier) >= masterAt;
const tierName = (tier: string) => tier[0] + tier.slice(1).toLowerCase();
const rankName = ({ tier, division }: Pick<Standing, 'tier' | 'division'>) =>
  isApex(tier)
    ? tierName(tier)
    : `${tierName(tier)} ${numerals[division - 1] ?? division}`;
const standingName = (s: Standing) => `${rankName(s)} ${s.lp} LP`;

/** LP climbed from the bottom of Iron, so ranks either side of a promotion compare. */
const ladderLp = ({ tier, division, lp }: Standing) =>
  isApex(tier)
    ? masterAt * 400 + lp
    : tiers.indexOf(tier) * 400 + (4 - division) * 100 + lp;

function progress(solo: Standing) {
  const { tier, division, lp } = solo;
  const { grandmaster, challenger } = league?.cutoffs ?? {};
  const bar = (
    from: number,
    to: number | undefined,
    next: Pick<Standing, 'tier' | 'division'>,
  ) =>
    to && to > from
      ? {
          from: `${rankName(solo)} · ${from} LP`,
          to: `${rankName(next)} · ${to} LP`,
          next: rankName(next),
          // Promotions to the top tiers happen once a day, so LP can pass a cutoff.
          left: Math.max(to - lp, 0),
          percent: Math.min(
            Math.max(((lp - from) / (to - from)) * 100, 0),
            100,
          ),
          color: colors[next.tier],
        }
      : undefined;
  if (tier === 'CHALLENGER') return undefined;
  if (tier === 'GRANDMASTER')
    return bar(grandmaster ?? 0, challenger, {
      tier: 'CHALLENGER',
      division: 1,
    });
  if (tier === 'MASTER')
    return bar(0, grandmaster, { tier: 'GRANDMASTER', division: 1 });
  return bar(
    0,
    100,
    division > 1
      ? { tier, division: division - 1 }
      : { tier: tiers[tiers.indexOf(tier) + 1], division: 4 },
  );
}

// Riot's official ranked emblems, one per tier; see docs/assets.md.
const emblems = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/league/*.png',
  { eager: true },
);

const day = 24 * 60 * 60 * 1000;

/** The last 30 days as percentages of the plot, or undefined with under two points. */
function trend() {
  const since = new Date(Date.now() - 30 * day).toISOString().slice(0, 10);
  const points = (league?.history ?? []).filter((p) => p.date >= since);
  if (points.length < 2) return undefined;
  const times = points.map((p) => Date.parse(p.date));
  const values = points.map(ladderLp);
  const start = times[0];
  const span = times[times.length - 1] - start;
  const low = Math.min(...values);
  const high = Math.max(...values);
  const x = times.map((time) => 4 + ((time - start) / span) * 92);
  const y = values.map((v) =>
    high === low ? 50 : 80 - ((v - low) / (high - low)) * 55,
  );
  const highAt = values.indexOf(high);
  const lowAt = values.indexOf(low);
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    change: values[values.length - 1] - values[0],
    start: formatDate(points[0].date, { year: false }),
    end: formatDate(points[points.length - 1].date, { year: false }),
    line: x.map((px, i) => `${round(px)},${round(y[i])}`).join(' '),
    first: round(x[0]),
    last: round(x[x.length - 1]),
    points: points.map((point, i) => {
      // Hover areas meet halfway between neighbouring points.
      const from = i ? (x[i - 1] + x[i]) / 2 : 0;
      const to = i < x.length - 1 ? (x[i] + x[i + 1]) / 2 : 100;
      return {
        x: round(((x[i] - from) / (to - from)) * 100),
        y: round(y[i]),
        from: round(from),
        width: round(to - from),
        label: isApex(point.tier) ? `${point.lp} LP` : standingName(point),
        date: formatDate(point.date, { year: false }),
        align: x[i] < 20 ? 'start' : x[i] > 80 ? 'end' : 'middle',
        mark:
          high === low
            ? undefined
            : i === highAt
              ? 'high'
              : i === lowAt
                ? 'low'
                : undefined,
        current: i === points.length - 1,
      };
    }),
  };
}

/** The About section's rank card, or undefined when there is no rank to show. */
export function leagueRank() {
  if (!league?.solo) return undefined;
  const { solo, peak } = league;
  const { wins, losses } = solo;
  return {
    url: leagueProfile.url,
    riotId: league.riotId,
    region: league.region,
    color: colors[solo.tier] ?? colors.SILVER,
    emblem: emblems[`../assets/league/${solo.tier.toLowerCase()}.png`]?.default,
    rank: rankName(solo),
    lp: solo.lp,
    wins,
    losses,
    winRate: Math.round((wins / Math.max(wins + losses, 1)) * 100),
    peak: peak && standingName(peak),
    progress: progress(solo),
    trend: trend(),
  };
}
