<template>
  <div class="p-5 space-y-6">
    <div class="animate-fade-up">
      <p class="section-title mb-1">Competitive</p>
      <h1 class="text-val-text-primary font-heading font-bold text-3xl tracking-wider uppercase">
        Rank Timeline
      </h1>
      <p class="text-val-text-muted text-sm font-heading mt-2 max-w-xl">
        Your competitive rank history by act. Peak rating is highlighted.
      </p>
    </div>

    <!-- Timeline -->
    <div class="relative val-card overflow-hidden animate-fade-up stagger-2">
      <!-- Ligne verticale -->
      <div class="absolute left-8 top-0 bottom-0 w-px bg-val-border hidden md:block" />

      <div class="divide-y divide-val-border/50">
        <div
          v-for="(entry, i) in timeline"
          :key="i"
          class="flex gap-6 md:gap-8 px-6 py-5 hover:bg-val-border/10 transition-colors items-center"
        >
          <!-- Icône rang -->
          <div class="relative flex-shrink-0">
            <div
              class="w-16 h-16 rounded-xl border-2 flex items-center justify-center bg-val-bg"
              :class="entry.peak ? 'border-val-red shadow-val-red' : 'border-val-border'"
            >
              <img :src="entry.img" :alt="entry.name" class="w-10 h-10 object-contain" />
            </div>
            <div v-if="entry.peak" class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-val-red flex items-center justify-center">
              <svg class="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>

          <!-- Infos -->
          <div class="flex-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-val-text-primary font-heading font-bold text-xl tracking-wider">
                {{ entry.name }}
              </h3>
              <span v-if="entry.peak" class="val-badge bg-val-red/20 text-val-red text-[9px]">Peak</span>
            </div>
            <p class="text-val-text-muted text-xs font-heading mt-0.5">
              {{ entry.season }} — {{ entry.act }}
            </p>
            <p class="text-val-text-muted text-[10px] font-heading mt-1">
              {{ entry.date }}
              <span v-if="entry.rr" class="ml-2 text-val-teal font-semibold">{{ entry.rr }} RR</span>
            </p>
          </div>

          <!-- RR -->
          <div v-if="entry.rr" class="text-right flex-shrink-0 hidden sm:block">
            <p class="text-val-teal font-heading font-bold text-2xl">{{ entry.rr }}</p>
            <p class="section-title text-[9px]">RR</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Légende rangs -->
    <div class="val-card p-5 animate-fade-up stagger-3">
      <p class="section-title mb-4">All Tiers</p>
      <div class="flex flex-wrap gap-3">
        <div
          v-for="t in tierOrder"
          :key="t"
          class="flex items-center gap-2 px-3 py-2 rounded-lg bg-val-bg/80 border border-val-border/50"
        >
          <img
            :src="`https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/${t}.png`"
            class="w-6 h-6 object-contain"
          />
          <span class="text-val-text-secondary text-xs font-heading">{{ getRankTierInfo(t).name }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const timeline = useRanksTimeline()
const tierOrder = [1, 4, 7, 10, 13, 16, 19, 22, 25]
</script>
