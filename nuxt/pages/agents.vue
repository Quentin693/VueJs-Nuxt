<template>
  <div class="p-5 space-y-5">

    <!-- Header stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <div v-for="(s, i) in (headerStats || [])" :key="s.label" class="val-card p-4 animate-fade-up" :class="`stagger-${i+1}`">
        <p class="section-title mb-1">{{ s.label }}</p>
        <p class="stat-number text-2xl" :style="{ color: s.color }">{{ s.value }}</p>
      </div>
    </div>

    <!-- Agents grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="(agent, i) in agents"
        :key="agent.id"
        class="val-card overflow-hidden relative group cursor-pointer hover:border-val-red/40 transition-all duration-300 animate-fade-up"
        :class="`stagger-${(i % 6) + 1}`"
      >
        <!-- Background glow -->
        <div
          class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          :style="{ background: `radial-gradient(ellipse at top right, ${agent.color}15, transparent)` }"
        />

        <div class="flex gap-0">
          <!-- Portrait -->
          <div class="w-28 flex-shrink-0 relative overflow-hidden">
            <img
              :src="agent.portrait"
              :alt="agent.name"
              class="w-full h-36 object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            <div class="absolute inset-0 bg-gradient-to-r from-transparent to-val-card" />
          </div>

          <!-- Stats -->
          <div class="flex-1 p-4 relative">
            <div class="flex items-start justify-between mb-3">
              <div>
                <span class="val-badge text-[9px] mb-1 block" :style="{ background: agent.color + '20', color: agent.color }">
                  {{ agent.role }}
                </span>
                <h3 class="text-val-text-primary font-heading font-bold text-xl tracking-wider">{{ agent.name }}</h3>
              </div>
              <img :src="agent.img" :alt="agent.name" class="w-8 h-8 opacity-60" />
            </div>

            <div class="grid grid-cols-2 gap-x-3 gap-y-1.5">
              <div>
                <p class="section-title text-[9px]">Win Rate</p>
                <p class="font-heading font-bold text-sm" :style="{ color: agent.color }">{{ agent.winRate }}%</p>
              </div>
              <div>
                <p class="section-title text-[9px]">KDA</p>
                <p class="font-heading font-bold text-sm text-val-text-primary">{{ agent.kda }}</p>
              </div>
              <div>
                <p class="section-title text-[9px]">HS%</p>
                <p class="font-heading font-bold text-sm text-val-yellow">{{ agent.headshotPct }}%</p>
              </div>
              <div>
                <p class="section-title text-[9px]">Matches</p>
                <p class="font-heading font-bold text-sm text-val-text-primary">{{ agent.matches }}</p>
              </div>
            </div>

            <!-- Win rate bar -->
            <div class="mt-3">
              <div class="h-1 bg-val-border rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full"
                  :style="{ width: `${agent.winRate}%`, background: agent.color }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const agentsFromApi = useValorantAgents()
const fallback = useAgents()
const agents = computed(() => (agentsFromApi.value?.length ? agentsFromApi.value : fallback))

const headerStats = computed(() => {
  const list = agents.value
  if (!list.length) return []
  return [
    { label: 'Agents Played', value: list.length, color: '#FF4655' },
    { label: 'Best Win Rate', value: `${Math.max(...list.map((a: { winRate: number }) => a.winRate))}%`, color: '#5CB85C' },
    { label: 'Best KDA', value: list.length ? Math.max(...list.map((a: { kda: number }) => a.kda)) : 0, color: '#C89BE0' },
    { label: 'Total Matches', value: list.reduce((s: number, a: { matches: number }) => s + a.matches, 0), color: '#F0B27A' },
  ]
})
</script>
