<template>
  <div class="p-5 space-y-5">

    <!-- Filters -->
    <div class="val-card p-4 flex flex-wrap gap-3 items-center animate-fade-up">
      <p class="section-title mr-2">Filter:</p>
      <button
        v-for="f in filters"
        :key="f"
        class="val-badge cursor-pointer transition-all duration-200"
        :class="activeFilter === f
          ? 'bg-val-red text-white'
          : 'bg-val-border text-val-text-secondary hover:bg-val-border/80'"
        @click="activeFilter = f"
      >{{ f }}</button>
      <div class="ml-auto flex items-center gap-2">
        <span class="section-title">{{ filteredMatches.length }} matches</span>
      </div>
    </div>

    <!-- Match list -->
    <div class="val-card overflow-hidden animate-fade-up stagger-2">
      <div class="grid grid-cols-12 px-5 py-3 border-b border-val-border">
        <p class="col-span-1 section-title">Result</p>
        <p class="col-span-3 section-title">Map / Agent</p>
        <p class="col-span-2 section-title text-center">Score</p>
        <p class="col-span-2 section-title text-center">KDA</p>
        <p class="col-span-1 section-title text-center hidden md:block">KDA Ratio</p>
        <p class="col-span-1 section-title text-center hidden md:block">HS%</p>
        <p class="col-span-1 section-title text-center hidden lg:block">ADR</p>
        <p class="col-span-1 section-title text-right">Date</p>
      </div>

      <div
        v-for="match in filteredMatches"
        :key="match.id"
        class="grid grid-cols-12 px-5 py-4 border-b border-val-border/50 hover:bg-val-border/20 transition-colors items-center cursor-pointer group"
      >
        <!-- Result -->
        <div class="col-span-1">
          <span
            class="val-badge"
            :class="match.result === 'win' ? 'bg-val-green/15 text-val-green' : 'bg-val-red/15 text-val-red'"
          >{{ match.result === 'win' ? 'W' : 'L' }}</span>
        </div>

        <!-- Map + Agent -->
        <div class="col-span-3 flex items-center gap-3">
          <img :src="match.mapImg" :alt="match.map" class="w-14 h-9 object-cover rounded-sm hidden sm:block flex-shrink-0" />
          <img :src="match.agentImg" :alt="match.agent" class="w-7 h-7 rounded-full flex-shrink-0" />
          <div class="min-w-0">
            <p class="text-val-text-primary text-sm font-heading font-bold truncate">{{ match.map }}</p>
            <p class="text-val-text-muted text-[10px] font-heading truncate">{{ match.agent }}</p>
          </div>
        </div>

        <!-- Score -->
        <div class="col-span-2 text-center">
          <p class="font-heading font-bold text-sm" :class="match.result === 'win' ? 'text-val-green' : 'text-val-red'">
            {{ match.score }}
          </p>
        </div>

        <!-- KDA -->
        <div class="col-span-2 text-center">
          <p class="text-val-text-primary text-sm font-heading font-bold">
            {{ match.kills }}/{{ match.deaths }}/{{ match.assists }}
          </p>
        </div>

        <!-- KDA Ratio -->
        <div class="col-span-1 text-center hidden md:block">
          <p
            class="font-heading font-bold text-sm"
            :class="match.kda >= 2 ? 'text-val-green' : match.kda >= 1 ? 'text-val-yellow' : 'text-val-red'"
          >{{ match.kda }}</p>
        </div>

        <!-- HS% -->
        <div class="col-span-1 text-center hidden md:block">
          <p class="text-val-yellow font-heading font-bold text-sm">{{ match.hs }}%</p>
        </div>

        <!-- ADR -->
        <div class="col-span-1 text-center hidden lg:block">
          <p class="text-val-purple-light font-heading font-bold text-sm">{{ match.adr }}</p>
        </div>

        <!-- Date -->
        <div class="col-span-1 text-right">
          <p class="text-val-text-muted text-[10px] font-heading">{{ match.date }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const matches = useMatches()
const filters = ['All', 'Wins', 'Losses']
const activeFilter = ref('All')

const filteredMatches = computed(() => {
  if (activeFilter.value === 'Wins') return matches.filter(m => m.result === 'win')
  if (activeFilter.value === 'Losses') return matches.filter(m => m.result === 'loss')
  return matches
})
</script>
