// Données mock — à connecter à l'API Henrikdev (api.henrikdev.xyz/valorant)
export const usePlayer = () => {
  return {
    name: 'Admin',
    tag: '#EUW',
    level: 75,
    rank: 'Diamond I',
    rankImg: 'https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/23.png',
    trackerScore: 914,
    trackerMax: 1000,
    card: 'https://media.valorant-api.com/playercards/9fb348bc-41a0-91ad-8a3e-818035c4e561/wideart.png',
  }
}

export const useAgents = () => {
  return [
    {
      id: 'clove', name: 'Clove', role: 'Controller',
      img: 'https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/displayicon.png',
      portrait: 'https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/fullportrait.png',
      color: '#C89BE0',
      playTime: '463H', winRate: 62.5, kda: 3.2,
      headshotPct: 12.6, damagePerRound: 210.6,
      killDamage: 1.94, scorePerRound: 320.4,
      matches: 184, wins: 115,
    },
    {
      id: 'phoenix', name: 'Phoenix', role: 'Duelist',
      img: 'https://media.valorant-api.com/agents/eb93336a-449b-9c1e-0ac7-d0b9baa3d8df/displayicon.png',
      portrait: 'https://media.valorant-api.com/agents/eb93336a-449b-9c1e-0ac7-d0b9baa3d8df/fullportrait.png',
      color: '#FF8C00',
      playTime: '210H', winRate: 54.1, kda: 2.8,
      headshotPct: 18.2, damagePerRound: 195.3,
      killDamage: 1.72, scorePerRound: 285.0,
      matches: 97, wins: 52,
    },
    {
      id: 'viper', name: 'Viper', role: 'Controller',
      img: 'https://media.valorant-api.com/agents/707eab51-4836-f488-046a-cda6bf494859/displayicon.png',
      portrait: 'https://media.valorant-api.com/agents/707eab51-4836-f488-046a-cda6bf494859/fullportrait.png',
      color: '#5CB85C',
      playTime: '178H', winRate: 58.3, kda: 2.5,
      headshotPct: 14.8, damagePerRound: 178.9,
      killDamage: 1.65, scorePerRound: 260.5,
      matches: 60, wins: 35,
    },
    {
      id: 'sova', name: 'Sova', role: 'Initiator',
      img: 'https://media.valorant-api.com/agents/320b2a48-4d9b-a075-30f1-1f93a9b638fa/displayicon.png',
      portrait: 'https://media.valorant-api.com/agents/320b2a48-4d9b-a075-30f1-1f93a9b638fa/fullportrait.png',
      color: '#3B8FAA',
      playTime: '135H', winRate: 51.7, kda: 2.2,
      headshotPct: 11.4, damagePerRound: 162.1,
      killDamage: 1.58, scorePerRound: 248.3,
      matches: 58, wins: 30,
    },
    {
      id: 'jett', name: 'Jett', role: 'Duelist',
      img: 'https://media.valorant-api.com/agents/add6443a-41bd-e414-f6ad-e58d267f4e95/displayicon.png',
      portrait: 'https://media.valorant-api.com/agents/add6443a-41bd-e414-f6ad-e58d267f4e95/fullportrait.png',
      color: '#A8D8EA',
      playTime: '89H', winRate: 48.2, kda: 2.9,
      headshotPct: 22.1, damagePerRound: 201.4,
      killDamage: 1.83, scorePerRound: 298.7,
      matches: 54, wins: 26,
    },
    {
      id: 'reyna', name: 'Reyna', role: 'Duelist',
      img: 'https://media.valorant-api.com/agents/a3bfb853-43b2-7238-a4f1-ad90e9e46bcc/displayicon.png',
      portrait: 'https://media.valorant-api.com/agents/a3bfb853-43b2-7238-a4f1-ad90e9e46bcc/fullportrait.png',
      color: '#8B5CF6',
      playTime: '65H', winRate: 55.6, kda: 3.4,
      headshotPct: 19.3, damagePerRound: 215.2,
      killDamage: 1.91, scorePerRound: 310.8,
      matches: 45, wins: 25,
    },
  ]
}

export const useWeapons = () => {
  return [
    {
      id: 'phantom', name: 'Phantom', type: 'Rifle',
      img: 'https://media.valorant-api.com/weapons/ee8e8d15-496b-07ac-e5f6-8fae5d4c7b1a/displayicon.png',
      kills: 1847, kdr: 2.4, headshotPct: 16.8,
      avgDamage: 142, matches: 312, color: '#FF4655',
    },
    {
      id: 'vandal', name: 'Vandal', type: 'Rifle',
      img: 'https://media.valorant-api.com/weapons/9c82e19d-4575-0200-1a81-3eacf00cf872/displayicon.png',
      kills: 1203, kdr: 2.1, headshotPct: 22.4,
      avgDamage: 156, matches: 218, color: '#FF8C00',
    },
    {
      id: 'operator', name: 'Operator', type: 'Sniper',
      img: 'https://media.valorant-api.com/weapons/a03b24d3-4319-996d-0f8c-94bbfba1dfc7/displayicon.png',
      kills: 642, kdr: 3.1, headshotPct: 31.2,
      avgDamage: 248, matches: 97, color: '#C89BE0',
    },
    {
      id: 'bucky', name: 'Bucky', type: 'Shotgun',
      img: 'https://media.valorant-api.com/weapons/910be174-449b-c412-ab22-d0873436b21b/displayicon.png',
      kills: 284, kdr: 1.8, headshotPct: 8.3,
      avgDamage: 89, matches: 64, color: '#5CB85C',
    },
    {
      id: 'spectre', name: 'Spectre', type: 'SMG',
      img: 'https://media.valorant-api.com/weapons/462080d1-4035-2937-7c09-27aa2a5c27a7/displayicon.png',
      kills: 398, kdr: 1.9, headshotPct: 13.7,
      avgDamage: 78, matches: 145, color: '#3B8FAA',
    },
    {
      id: 'odin', name: 'Odin', type: 'Machine Gun',
      img: 'https://media.valorant-api.com/weapons/63e6c2b6-4a8e-869c-3d4c-e38355226584/displayicon.png',
      kills: 156, kdr: 1.5, headshotPct: 7.1,
      avgDamage: 71, matches: 38, color: '#F0B27A',
    },
  ]
}

export const useMaps = () => {
  return [
    { id: 'icebox', name: 'Icebox', img: 'https://media.valorant-api.com/maps/e2ad5c54-4114-a870-9641-8ea21279579a/splash.png', wins: 18, total: 20, winRate: 90 },
    { id: 'haven', name: 'Haven', img: 'https://media.valorant-api.com/maps/2bee0dc9-4ffe-519b-1cbd-7825ad097495/splash.png', wins: 11, total: 17, winRate: 65 },
    { id: 'breeze', name: 'Breeze', img: 'https://media.valorant-api.com/maps/2c9d57ec-4431-9c5e-9bc4-8674ac3f7c0a/splash.png', wins: 8, total: 14, winRate: 57 },
    { id: 'ascent', name: 'Ascent', img: 'https://media.valorant-api.com/maps/7eaecc1b-4337-bbf6-6ab9-04b8f06b3319/splash.png', wins: 9, total: 16, winRate: 56 },
    { id: 'bind', name: 'Bind', img: 'https://media.valorant-api.com/maps/2fe4ed3a-450a-790b-bd16-4d258954e0d5/splash.png', wins: 7, total: 13, winRate: 54 },
    { id: 'sunset', name: 'Sunset', img: 'https://media.valorant-api.com/maps/92584fbe-486a-b1b2-a405-f0e09ff5cfdd/splash.png', wins: 6, total: 12, winRate: 50 },
  ]
}

export const useMatches = () => {
  return [
    { id: 1, map: 'Breeze', mapImg: 'https://media.valorant-api.com/maps/2c9d57ec-4431-9c5e-9bc4-8674ac3f7c0a/listviewicon.png', agent: 'Clove', agentImg: 'https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/displayicon.png', score: '13 : 6', result: 'win', kills: 24, deaths: 8, assists: 6, kda: 3.8, hs: 18.2, adr: 228, date: '2h ago' },
    { id: 2, map: 'Icebox', mapImg: 'https://media.valorant-api.com/maps/e2ad5c54-4114-a870-9641-8ea21279579a/listviewicon.png', agent: 'Clove', agentImg: 'https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/displayicon.png', score: '11 : 13', result: 'loss', kills: 18, deaths: 14, assists: 4, kda: 1.6, hs: 11.4, adr: 172, date: '5h ago' },
    { id: 3, map: 'Breeze', mapImg: 'https://media.valorant-api.com/maps/2c9d57ec-4431-9c5e-9bc4-8674ac3f7c0a/listviewicon.png', agent: 'Phoenix', agentImg: 'https://media.valorant-api.com/agents/eb93336a-449b-9c1e-0ac7-d0b9baa3d8df/displayicon.png', score: '8 : 13', result: 'loss', kills: 15, deaths: 16, assists: 3, kda: 1.1, hs: 14.8, adr: 158, date: '1d ago' },
    { id: 4, map: 'Haven', mapImg: 'https://media.valorant-api.com/maps/2bee0dc9-4ffe-519b-1cbd-7825ad097495/listviewicon.png', agent: 'Clove', agentImg: 'https://media.valorant-api.com/agents/1dbf2edd-4729-0984-3115-daa5eed44993/displayicon.png', score: '11 : 5', result: 'win', kills: 22, deaths: 9, assists: 7, kda: 3.2, hs: 16.7, adr: 212, date: '1d ago' },
    { id: 5, map: 'Icebox', mapImg: 'https://media.valorant-api.com/maps/e2ad5c54-4114-a870-9641-8ea21279579a/listviewicon.png', agent: 'Sova', agentImg: 'https://media.valorant-api.com/agents/320b2a48-4d9b-a075-30f1-1f93a9b638fa/displayicon.png', score: '13 : 9', result: 'win', kills: 19, deaths: 11, assists: 10, kda: 2.6, hs: 12.1, adr: 189, date: '2d ago' },
    { id: 6, map: 'Haven', mapImg: 'https://media.valorant-api.com/maps/2bee0dc9-4ffe-519b-1cbd-7825ad097495/listviewicon.png', agent: 'Viper', agentImg: 'https://media.valorant-api.com/agents/707eab51-4836-f488-046a-cda6bf494859/displayicon.png', score: '9 : 13', result: 'loss', kills: 14, deaths: 15, assists: 8, kda: 1.5, hs: 9.8, adr: 143, date: '2d ago' },
  ]
}
