<template>
  <div class="p-4 lg:p-5 h-full overflow-y-auto">
    <div class="grid grid-cols-12 gap-3.5 auto-rows-min">

      <!-- ═══════════════════════════════════════════ -->
      <!-- TOP AGENT — Large card (left, spans 8 cols) -->
      <!-- ═══════════════════════════════════════════ -->
      <div class="col-span-12 xl:col-span-8 agent-card relative overflow-hidden animate-fade-up">
        <!-- Background glow -->
        <div class="absolute inset-0 bg-gradient-to-br from-[#2B1B3D] via-val-card to-val-card" />
        <div class="absolute top-0 right-0 w-2/3 h-full opacity-20 bg-gradient-to-l from-[#7B5EA7] to-transparent" />

        <div class="relative flex h-full min-h-[280px]">
          <!-- Left: info -->
          <div class="flex-1 p-5 flex flex-col justify-between z-10">
            <div>
              <p class="text-val-teal text-[11px] font-heading font-bold tracking-[0.3em] uppercase mb-1">Top Agent</p>
              <h2 class="text-val-red font-heading font-bold text-4xl lg:text-5xl tracking-wider uppercase leading-none">
                {{ topAgent?.name }}
              </h2>
              <p class="text-val-text-secondary text-xs font-heading tracking-wider mt-1">
                Play Time <span class="text-val-text-primary font-bold">{{ topAgent?.playTime }}</span>
              </p>

              <!-- Abilities row -->
              <div class="flex items-center gap-2 mt-3">
                <div v-for="n in 4" :key="n" class="w-7 h-7 rounded-full bg-val-border/50 flex items-center justify-center">
                  <img :src="topAgent?.img" class="w-4 h-4 opacity-60" />
                </div>
              </div>
            </div>

            <!-- Stats grid -->
            <div class="grid grid-cols-3 gap-x-5 gap-y-2 mt-4">
              <div v-for="stat in agentStats" :key="stat.label">
                <p class="text-val-text-muted text-[9px] font-heading tracking-[0.2em] uppercase">{{ stat.label }}</p>
                <p class="text-val-text-primary font-heading font-bold text-lg leading-tight">{{ stat.value }}</p>
              </div>
            </div>
          </div>

          <!-- Center: Big win rate number -->
          <div class="absolute top-6 right-[38%] lg:right-[42%] z-10 select-none pointer-events-none">
            <p class="font-heading font-bold text-[8rem] lg:text-[10rem] leading-none text-white/[0.06] tracking-tighter">
              {{ topAgent?.winRate }}
            </p>
          </div>

          <!-- Right side: Win Ratio label -->
          <div class="absolute bottom-5 right-5 z-10 text-right hidden md:block">
            <p class="text-val-text-muted text-[9px] font-heading tracking-[0.3em] uppercase">Win</p>
            <p class="text-val-text-muted text-[9px] font-heading tracking-[0.3em] uppercase -mt-0.5">Ratio</p>
          </div>

          <!-- Agent portrait -->
          <div class="w-48 lg:w-64 flex-shrink-0 relative overflow-hidden hidden sm:block">
            <img
              :src="topAgent?.portrait"
              class="absolute inset-0 w-full h-full object-cover object-top scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-r from-val-card via-val-card/40 to-transparent" />
            <div class="absolute inset-0 bg-gradient-to-t from-val-card via-transparent to-transparent" />
          </div>
        </div>
      </div>

      <!-- ══════════════════════════════════════ -->
      <!-- TRACKER SCORE + LAST MATCH (right col) -->
      <!-- ══════════════════════════════════════ -->
      <div class="col-span-12 xl:col-span-4 flex flex-col gap-3.5">

        <!-- Tracker Score -->
        <div class="val-card p-4 flex items-center gap-4 animate-fade-up stagger-1">
          <div class="flex-1">
            <div class="flex items-baseline gap-2">
              <span class="font-heading font-bold text-3xl text-val-text-primary tracking-wider">{{ player.trackerScore }}</span>
              <span class="text-val-text-muted font-heading text-sm">/ {{ player.trackerMax }}</span>
            </div>
            <p class="text-val-text-secondary text-[10px] font-heading tracking-[0.25em] uppercase mt-0.5">Tracker Score</p>
            <div class="mt-2 h-1.5 bg-val-border rounded-full overflow-hidden">
              <div class="h-full rounded-full bg-gradient-val animate-bar" :style="{ width: `${(player.trackerScore / player.trackerMax) * 100}%` }" />
            </div>
          </div>
          <!-- Shield icon -->
          <div class="w-14 h-14 flex-shrink-0 relative">
            <div class="absolute inset-0 rounded-lg bg-gradient-to-br from-val-teal/20 to-val-teal/5 flex items-center justify-center">
              <svg class="w-8 h-8 text-val-teal" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7l-9-5zm0 2.18l7 3.89v4.93c0 4.33-3.08 8.36-7 9.25-3.92-.89-7-4.92-7-9.25V8.07l7-3.89z"/>
                <path d="M10 15.5l-3.5-3.5 1.41-1.41L10 12.67l5.59-5.59L17 8.5l-7 7z" opacity="0.6"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Last Match -->
        <div class="val-card flex-1 animate-fade-up stagger-2 flex flex-col">
          <div class="px-4 py-3 border-b border-val-border flex items-center justify-between">
            <p class="text-val-text-primary text-xs font-heading font-bold tracking-[0.25em] uppercase">Last Match</p>
            <NuxtLink to="/matches" class="text-val-text-muted text-[10px] font-heading tracking-wider hover:text-val-red transition-colors">
              View all
            </NuxtLink>
          </div>
          <div class="flex-1 divide-y divide-val-border/50">
            <div
              v-for="match in recentMatches"
              :key="match.id"
              class="flex items-center gap-2.5 px-4 py-2.5 hover:bg-val-border/20 transition-colors cursor-pointer group"
            >
              <!-- Map icon -->
              <img :src="match.mapImg" class="w-8 h-8 rounded object-cover flex-shrink-0" />
              <!-- Map name -->
              <span class="text-val-text-secondary text-xs font-heading font-semibold tracking-wider flex-1 uppercase">
                {{ match.map }}
              </span>
              <!-- Score -->
              <span
                class="font-heading font-bold text-sm tracking-wider tabular-nums"
                :class="match.result === 'win' ? 'text-val-green' : 'text-val-red'"
              >{{ match.score }}</span>
              <!-- Agent icon -->
              <img :src="match.agentImg" class="w-5 h-5 rounded-full flex-shrink-0 opacity-70" />
            </div>
          </div>
          <!-- Nav arrow -->
          <div class="px-4 py-2 border-t border-val-border/50 flex justify-end">
            <button class="w-6 h-6 rounded-full border border-val-border flex items-center justify-center text-val-text-muted hover:text-val-red hover:border-val-red transition-colors">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- ═══════════════════════════════════ -->
      <!-- AGENTS ROW (full width, scrollable) -->
      <!-- ═══════════════════════════════════ -->
      <div class="col-span-12 xl:col-span-8 animate-fade-up stagger-3">
        <p class="text-val-text-primary text-xs font-heading font-bold tracking-[0.3em] uppercase mb-3">Agents</p>
        <div class="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          <div
            v-for="agent in agents"
            :key="agent.id"
            class="agent-thumb group cursor-pointer flex-shrink-0"
          >
            <div
              class="w-28 h-36 rounded-lg overflow-hidden relative border-2 transition-all duration-300"
              :class="agent.name === topAgent?.name ? 'border-val-red shadow-val-red' : 'border-val-border hover:border-val-text-muted'"
            >
              <img
                :src="agent.portrait"
                class="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-val-bg via-val-bg/30 to-transparent" />
              <!-- Agent name overlay -->
              <div class="absolute bottom-0 left-0 right-0 p-2 text-center">
                <p class="text-white font-heading font-bold text-sm tracking-wider uppercase truncate">
                  {{ agent.name }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ═════════════════════ -->
      <!-- TOP WEAPONS (right)  -->
      <!-- ═════════════════════ -->
      <div class="col-span-12 xl:col-span-4 val-card animate-fade-up stagger-4 row-span-2">
        <div class="px-4 py-3 border-b border-val-border">
          <p class="text-val-text-primary text-xs font-heading font-bold tracking-[0.3em] uppercase">Top Weapons</p>
        </div>
        <div class="divide-y divide-val-border/50">
          <div
            v-for="weapon in topWeapons"
            :key="weapon.id"
            class="px-4 py-3 hover:bg-val-border/15 transition-colors cursor-pointer group"
          >
            <div class="flex items-center gap-3 mb-2">
              <p class="text-val-text-primary font-heading font-bold text-sm tracking-wider uppercase flex-1">{{ weapon.name }}</p>
              <span class="text-val-text-muted text-[9px] font-heading tracking-wider">{{ weapon.type }}</span>
            </div>
            <!-- Weapon image -->
            <div class="relative h-8 mb-2">
              <img
                :src="weapon.img"
                class="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                :style="{ filter: `drop-shadow(0 0 8px ${weapon.color}40)` }"
              />
            </div>
            <!-- Stats bar -->
            <div class="flex items-center gap-2">
              <div class="flex-1 h-1 bg-val-border rounded-full overflow-hidden">
                <div class="h-full rounded-full animate-bar" :style="{ width: `${(weapon.kills / 2000) * 100}%`, background: weapon.color }" />
              </div>
              <span class="text-[10px] font-heading font-bold" :style="{ color: weapon.color }">{{ weapon.kills }}</span>
              <span class="text-val-text-muted text-[9px] font-heading">kills</span>
            </div>
            <!-- HS% -->
            <div class="flex items-center gap-2 mt-1">
              <div class="flex-1 h-1 bg-val-border rounded-full overflow-hidden">
                <div class="h-full rounded-full bg-val-yellow animate-bar" :style="{ width: `${weapon.headshotPct}%` }" />
              </div>
              <span class="text-[10px] font-heading font-bold text-val-yellow">{{ weapon.headshotPct }}%</span>
              <span class="text-val-text-muted text-[9px] font-heading">HS</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ═════════════════════════════ -->
      <!-- TOP MAPS (bottom left, cards) -->
      <!-- ═════════════════════════════ -->
      <div class="col-span-12 xl:col-span-8 animate-fade-up stagger-5">
        <p class="text-val-text-primary text-xs font-heading font-bold tracking-[0.3em] uppercase mb-3">Top Maps</p>
        <div class="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
          <div
            v-for="map in maps"
            :key="map.id"
            class="flex-shrink-0 w-44 group cursor-pointer"
          >
            <div class="relative h-28 rounded-lg overflow-hidden border border-val-border group-hover:border-val-text-muted transition-colors">
              <img
                :src="map.img"
                class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-val-bg via-val-bg/40 to-transparent" />

              <!-- Favourite icon -->
              <button class="absolute top-2 right-2 text-val-text-muted hover:text-val-red transition-colors z-10">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
              </button>

              <!-- Map name + win rate -->
              <div class="absolute bottom-0 left-0 right-0 p-2.5">
                <p class="text-white font-heading font-bold text-base tracking-wider uppercase">{{ map.name }}</p>
                <p class="font-heading font-bold text-[10px] tracking-wider"
                  :class="map.winRate >= 60 ? 'text-val-green' : map.winRate >= 50 ? 'text-val-yellow' : 'text-val-red'">
                  {{ map.winRate }}% Win Rate
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ════════════════════════════ -->
      <!-- RANK CARD (bottom overlay)  -->
      <!-- ════════════════════════════ -->

    </div>
  </div>
</template>

<script setup lang="ts">
const player = usePlayer()
const allMatches = useMatches()

const agentsFromApi = useValorantAgents()
const weaponsFromApi = useValorantWeapons()
const mapsFromApi = useValorantMaps()
const fallbackAgents = useAgents()
const fallbackWeapons = useWeapons()
const fallbackMaps = useMaps()

const agents = computed(() => (agentsFromApi.value?.length ? agentsFromApi.value : fallbackAgents))
const weapons = computed(() => (weaponsFromApi.value?.length ? weaponsFromApi.value : fallbackWeapons))
const maps = computed(() => (mapsFromApi.value?.length ? mapsFromApi.value : fallbackMaps))

const topAgent = computed(() => agents.value[0] || fallbackAgents[0])
const topWeapons = computed(() => weapons.value.slice(0, 3))
const recentMatches = allMatches.slice(0, 4)

const agentStats = computed(() => [
  { label: 'Headshot %', value: topAgent.value?.headshotPct },
  { label: 'K/D/R', value: topAgent.value?.kda },
  { label: 'Damage/R', value: topAgent.value?.damagePerRound },
  { label: 'Kill/Damage', value: topAgent.value?.killDamage },
  { label: 'Score/R', value: topAgent.value?.scorePerRound },
])
</script>

<style scoped>
.agent-card {
  @apply bg-val-card border border-val-border shadow-card;
  border-radius: 14px;
}

.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
</style>
