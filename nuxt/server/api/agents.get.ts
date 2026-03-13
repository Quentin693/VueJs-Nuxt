export default defineEventHandler(async () => {
  const data = await $fetch<{ status: number; data: Array<{
    uuid: string
    displayName: string
    displayIcon: string
    fullPortrait: string
    role: { displayName: string }
    backgroundGradientColors: string[]
  }> }>('https://valorant-api.com/v1/agents?isPlayableCharacter=true&language=en-US')
  if (data.status !== 200 || !data.data) return []
  return data.data.map((a) => ({
    id: a.uuid,
    name: a.displayName,
    role: a.role?.displayName || 'Agent',
    img: a.displayIcon,
    portrait: a.fullPortrait,
    color: a.backgroundGradientColors?.[0] ? `#${a.backgroundGradientColors[0].slice(0, 6)}` : '#7B5EA7',
  }))
})
