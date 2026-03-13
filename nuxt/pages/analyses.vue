<template>
  <div class="p-5 space-y-5">

    <!-- Performance overview bars -->
    <div class="grid grid-cols-12 gap-4">
      <div class="col-span-12 lg:col-span-7 val-card animate-fade-up">
        <div class="p-4 border-b border-val-border">
          <p class="section-title">Performance by Agent</p>
        </div>
        <div class="p-4 space-y-4">
          <div v-for="agent in agents" :key="agent.id" class="flex items-center gap-3">
            <img :src="agent.img" class="w-7 h-7 rounded-full flex-shrink-0" />
            <span class="text-val-text-secondary text-xs font-heading w-16 flex-shrink-0">{{ agent.name }}</span>
            <div class="flex-1 h-2 bg-val-border rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-1000"
                :style="{ width: `${agent.winRate}%`, background: agent.color }"
              />
            </div>
            <span class="font-heading font-bold text-xs w-10 text-right" :style="{ color: agent.color }">
              {{ agent.winRate }}%
            </span>
            <span class="text-val-text-muted text-[10px] font-heading w-14 text-right">{{ agent.matches }}M</span>
          </div>
        </div>
      </div>

      <!-- KDA breakdown -->
      <div class="col-span-12 lg:col-span-5 val-card animate-fade-up stagger-2">
        <div class="p-4 border-b border-val-border">
          <p class="section-title">KDA Breakdown</p>
        </div>
        <div class="p-5 space-y-5">
          <div v-for="stat in kdaStats" :key="stat.label">
            <div class="flex items-center justify-between mb-2">
              <span class="text-val-text-secondary text-xs font-heading">{{ stat.label }}</span>
              <span class="font-heading font-bold text-sm" :style="{ color: stat.color }">{{ stat.value }}</span>
            </div>
            <div class="h-2 bg-val-border rounded-full overflow-hidden">
              <div
                class="h-full rounded-full"
                :style="{ width: `${stat.pct}%`, background: stat.color }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Weapon vs Agent win rate heatmap-style -->
    <div class="val-card animate-fade-up stagger-3">
      <div class="p-4 border-b border-val-border">
        <p class="section-title">Headshot % by Agent</p>
      </div>
      <div class="p-4 flex flex-wrap gap-3">
        <div
          v-for="agent in agents"
          :key="agent.id"
          class="flex flex-col items-center gap-2 group cursor-pointer"
        >
          <div class="relative">
            <svg class="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#2A3F52" stroke-width="2.5" />
              <circle
                cx="18" cy="18" r="15.9" fill="none"
                :stroke="agent.color" stroke-width="2.5"
                stroke-dasharray="100"
                :stroke-dashoffset="100 - agent.headshotPct * 3.5"
                stroke-linecap="round"
                class="transition-all duration-1000"
              />
            </svg>
            <img :src="agent.img" class="absolute inset-0 m-auto w-6 h-6 rounded-full" />
          </div>
          <p class="font-heading font-bold text-xs" :style="{ color: agent.color }">{{ agent.headshotPct }}%</p>
          <p class="text-val-text-muted text-[9px] font-heading">{{ agent.name }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const agentsFromApi = useValorantAgents()
const fallback = useAgents()
const agents = computed(() => (agentsFromApi.value?.length ? agentsFromApi.value : fallback))

const kdaStats = [
  { label: 'Avg Kills/Match', value: '19.4', pct: 78, color: '#FF4655' },
  { label: 'Avg Deaths/Match', value: '11.2', pct: 45, color: '#9AACB8' },
  { label: 'Avg Assists/Match', value: '6.8', pct: 55, color: '#C89BE0' },
  { label: 'First Blood Rate', value: '34%', pct: 34, color: '#F0B27A' },
  { label: 'Clutch Rate (1v1)', value: '58%', pct: 58, color: '#5CB85C' },
]
</script>
