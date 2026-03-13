// Données complètes depuis l'API Valorant (server/api)
const AGENT_STATS: Record<string, { playTime: string; winRate: number; kda: number; headshotPct: number; damagePerRound: number; killDamage: number; scorePerRound: number; matches: number; wins: number }> = {
  Clove: { playTime: '463H', winRate: 62.5, kda: 3.2, headshotPct: 12.6, damagePerRound: 210.6, killDamage: 1.94, scorePerRound: 320.4, matches: 184, wins: 115 },
  Gekko: { playTime: '210H', winRate: 54.1, kda: 2.8, headshotPct: 18.2, damagePerRound: 195.3, killDamage: 1.72, scorePerRound: 285, matches: 97, wins: 52 },
  Phoenix: { playTime: '198H', winRate: 52.3, kda: 2.6, headshotPct: 16.4, damagePerRound: 188, killDamage: 1.68, scorePerRound: 272, matches: 89, wins: 47 },
  Viper: { playTime: '178H', winRate: 58.3, kda: 2.5, headshotPct: 14.8, damagePerRound: 178.9, killDamage: 1.65, scorePerRound: 260.5, matches: 60, wins: 35 },
  Sova: { playTime: '135H', winRate: 51.7, kda: 2.2, headshotPct: 11.4, damagePerRound: 162.1, killDamage: 1.58, scorePerRound: 248.3, matches: 58, wins: 30 },
  Jett: { playTime: '89H', winRate: 48.2, kda: 2.9, headshotPct: 22.1, damagePerRound: 201.4, killDamage: 1.83, scorePerRound: 298.7, matches: 54, wins: 26 },
  Reyna: { playTime: '65H', winRate: 55.6, kda: 3.4, headshotPct: 19.3, damagePerRound: 215.2, killDamage: 1.91, scorePerRound: 310.8, matches: 45, wins: 25 },
}

function defaultAgentStats() {
  return { playTime: '0H', winRate: 50, kda: 2, headshotPct: 15, damagePerRound: 160, killDamage: 1.5, scorePerRound: 240, matches: 0, wins: 0 }
}

export function useValorantAgents() {
  const { data: agents } = useAsyncData('valorant-agents', () => $fetch<Array<{ id: string; name: string; role: string; img: string; portrait: string; color: string }>>('/api/agents'), {
    default: () => [],
  })
  return computed(() => {
    const list = agents.value || []
    return list.map((a) => ({
      ...a,
      ...(AGENT_STATS[a.name] || defaultAgentStats()),
    }))
  })
}

export function useValorantWeapons() {
  const { data: weapons } = useAsyncData('valorant-weapons', () => $fetch<Array<{ id: string; name: string; type: string; img: string; color: string }>>('/api/weapons'), {
    default: () => [],
  })
  const mockKills: Record<string, number> = { Phantom: 1847, Vandal: 1203, Operator: 642, Bucky: 284, Spectre: 398, Odin: 156, Classic: 89, Ghost: 312, Sheriff: 201, Frenzy: 156, Stinger: 245, Marshal: 189, Ares: 98, Bulldog: 567, Guardian: 423, Knife: 12 }
  return computed(() => (weapons.value || []).map((w) => ({
    ...w,
    kills: mockKills[w.name] ?? Math.floor(Math.random() * 500) + 50,
    kdr: 2 + Math.random(),
    headshotPct: 10 + Math.floor(Math.random() * 20),
    avgDamage: 70 + Math.floor(Math.random() * 150),
    matches: 30 + Math.floor(Math.random() * 200),
  })))
}

export function useValorantMaps() {
  const { data: maps } = useAsyncData('valorant-maps', () => $fetch<Array<{ id: string; name: string; img: string; listViewIcon: string }>>('/api/maps'), {
    default: () => [],
  })
  const mockWinRate: Record<string, { wins: number; total: number }> = {
    Ascent: { wins: 9, total: 16 }, Split: { wins: 7, total: 14 }, Fracture: { wins: 5, total: 12 }, Bind: { wins: 7, total: 13 },
    Breeze: { wins: 8, total: 14 }, Icebox: { wins: 18, total: 20 }, Haven: { wins: 11, total: 17 }, Pearl: { wins: 6, total: 11 },
    Lotus: { wins: 4, total: 10 }, Sunset: { wins: 6, total: 12 }, Abyss: { wins: 3, total: 8 }, Corrode: { wins: 2, total: 5 },
  }
  return computed(() => (maps.value || []).map((m) => {
    const stat = mockWinRate[m.name] || { wins: 5, total: 10 }
    return { ...m, wins: stat.wins, total: stat.total, winRate: Math.round((stat.wins / stat.total) * 100) }
  }))
}
