<template>
  <div class="p-5">
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="(map, i) in maps"
        :key="map.id"
        class="val-card overflow-hidden group cursor-pointer hover:border-val-red/40 transition-all duration-300 animate-fade-up"
        :class="`stagger-${(i % 6) + 1}`"
      >
        <div class="relative overflow-hidden h-32">
          <img :src="map.img" :alt="map.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-val-card via-transparent to-transparent" />
          <div class="absolute bottom-3 left-4">
            <h3 class="text-white font-heading font-bold text-2xl tracking-wider uppercase">{{ map.name }}</h3>
          </div>
          <div
            class="absolute top-3 right-3 val-badge"
            :class="map.winRate >= 60 ? 'bg-val-green/80 text-white' : map.winRate >= 50 ? 'bg-val-yellow/80 text-val-bg' : 'bg-val-red/80 text-white'"
          >
            {{ map.winRate }}% WR
          </div>
        </div>
        <div class="p-4 grid grid-cols-3 gap-3">
          <div class="text-center">
            <p class="stat-number text-xl text-val-green">{{ map.wins }}</p>
            <p class="section-title text-[9px]">Wins</p>
          </div>
          <div class="text-center">
            <p class="stat-number text-xl text-val-red">{{ map.total - map.wins }}</p>
            <p class="section-title text-[9px]">Losses</p>
          </div>
          <div class="text-center">
            <p class="stat-number text-xl text-val-text-primary">{{ map.total }}</p>
            <p class="section-title text-[9px]">Total</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const mapsFromApi = useValorantMaps()
const fallback = useMaps()
const maps = computed(() => (mapsFromApi.value?.length ? mapsFromApi.value : fallback))
</script>
