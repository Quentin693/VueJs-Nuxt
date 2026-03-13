export default defineEventHandler(async () => {
  const data = await $fetch<{ status: number; data: Array<{
    uuid: string
    displayName: string
    splash: string
    listViewIcon: string
    tacticalDescription: string | null
  }> }>('https://valorant-api.com/v1/maps?language=en-US')
  if (data.status !== 200 || !data.data) return []
  return data.data
    .filter((m) => m.tacticalDescription && !m.displayName.startsWith('Skirmish') && m.displayName !== 'District' && m.displayName !== 'Piazza')
    .map((m) => ({
      id: m.uuid,
      name: m.displayName,
      img: m.splash,
      listViewIcon: m.listViewIcon,
    }))
})
