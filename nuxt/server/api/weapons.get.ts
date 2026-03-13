export default defineEventHandler(async () => {
  const data = await $fetch<{ status: number; data: Array<{
    uuid: string
    displayName: string
    displayIcon: string
    category: string
  }> }>('https://valorant-api.com/v1/weapons?language=en-US')
  if (data.status !== 200 || !data.data) return []
  const categoryMap: Record<string, string> = {
    'EEquippableCategory::Heavy': 'Heavy',
    'EEquippableCategory::Rifle': 'Rifle',
    'EEquippableCategory::Shotgun': 'Shotgun',
    'EEquippableCategory::Sidearm': 'Sidearm',
    'EEquippableCategory::SMG': 'SMG',
    'EEquippableCategory::Sniper': 'Sniper',
    'EEquippableCategory::Melee': 'Melee',
  }
  const colors = ['#FF4655', '#FF8C00', '#C89BE0', '#5CB85C', '#3B8FAA', '#F0B27A', '#00C2C2', '#8B5CF6']
  return data.data.map((w, i) => ({
    id: w.uuid,
    name: w.displayName,
    type: categoryMap[w.category] || w.category?.replace('EEquippableCategory::', '') || 'Weapon',
    img: w.displayIcon,
    color: colors[i % colors.length],
  }))
})
