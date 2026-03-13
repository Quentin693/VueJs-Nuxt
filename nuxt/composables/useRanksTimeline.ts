// Timeline des rangs — Tracker.gg tier icons: https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/{tier}.png
// Tier order: Unranked 0, Iron 1-3 (1-3), Bronze 1-3 (4-6), Silver 1-3 (7-9), Gold 1-3 (10-12), Platinum 1-3 (13-15), Diamond 1-3 (16-18), Ascendant 1-3 (19-21), Immortal 1-3 (22-24), Radiant (25)
export interface RankEntry {
  tier: number
  name: string
  short: string
  img: string
  season: string
  act: string
  date: string
  rr?: number
  peak?: boolean
}

const RANK_NAMES: Record<number, string> = {
  0: 'Unranked',
  1: 'Iron 1', 2: 'Iron 2', 3: 'Iron 3',
  4: 'Bronze 1', 5: 'Bronze 2', 6: 'Bronze 3',
  7: 'Silver 1', 8: 'Silver 2', 9: 'Silver 3',
  10: 'Gold 1', 11: 'Gold 2', 12: 'Gold 3',
  13: 'Platinum 1', 14: 'Platinum 2', 15: 'Platinum 3',
  16: 'Diamond 1', 17: 'Diamond 2', 18: 'Diamond 3',
  19: 'Ascendant 1', 20: 'Ascendant 2', 21: 'Ascendant 3',
  22: 'Immortal 1', 23: 'Immortal 2', 24: 'Immortal 3',
  25: 'Radiant',
}

export function useRanksTimeline() {
  const timeline = ref<RankEntry[]>([
    { tier: 1, name: 'Iron 1', short: 'I1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/1.png', season: 'Episode 5', act: 'Act 1', date: 'Jan 2022', rr: 12 },
    { tier: 4, name: 'Bronze 1', short: 'B1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/4.png', season: 'Episode 5', act: 'Act 2', date: 'Mar 2022', rr: 45 },
    { tier: 7, name: 'Silver 1', short: 'S1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/7.png', season: 'Episode 6', act: 'Act 1', date: 'Jun 2022', rr: 68 },
    { tier: 10, name: 'Gold 1', short: 'G1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/10.png', season: 'Episode 6', act: 'Act 2', date: 'Aug 2022', rr: 82 },
    { tier: 13, name: 'Platinum 1', short: 'P1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/13.png', season: 'Episode 7', act: 'Act 1', date: 'Oct 2022', rr: 91 },
    { tier: 16, name: 'Diamond 1', short: 'D1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/16.png', season: 'Episode 7', act: 'Act 3', date: 'Jan 2023', rr: 78, peak: true },
    { tier: 15, name: 'Platinum 3', short: 'P3', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/15.png', season: 'Episode 8', act: 'Act 1', date: 'Apr 2023', rr: 95 },
    { tier: 17, name: 'Diamond 2', short: 'D2', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/17.png', season: 'Episode 8', act: 'Act 2', date: 'Jun 2023', rr: 102 },
    { tier: 19, name: 'Ascendant 1', short: 'A1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/19.png', season: 'Episode 8', act: 'Act 3', date: 'Aug 2023', rr: 88 },
    { tier: 23, name: 'Diamond I (Peak)', short: 'D1', img: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/23.png', season: 'Episode 9', act: 'Act 2', date: 'Current', rr: 94, peak: true },
  ])
  return timeline
}

export function getRankTierInfo(tier: number) {
  return {
    name: RANK_NAMES[tier] ?? 'Unranked',
    img: `https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/${tier}.png`,
  }
}
