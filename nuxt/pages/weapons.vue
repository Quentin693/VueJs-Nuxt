<template>
  <div class="p-5 space-y-5">

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <div
        v-for="(weapon, i) in weapons"
        :key="weapon.id"
        class="val-card p-5 group hover:border-val-red/30 transition-all duration-300 animate-fade-up"
        :class="`stagger-${(i % 6) + 1}`"
      >
        <!-- Weapon image -->
        <div class="flex items-center justify-center py-4 mb-4 bg-val-bg rounded-sm relative overflow-hidden">
          <div class="absolute inset-0 opacity-10" :style="{ background: `radial-gradient(ellipse, ${weapon.color}, transparent)` }" />
          <img
            :src="weapon.img"
            :alt="weapon.name"
            class="h-10 object-contain group-hover:scale-110 transition-transform duration-500 relative z-10"
            :style="{ filter: `drop-shadow(0 0 12px ${weapon.color}80)` }"
          />
        </div>

        <div class="flex items-start justify-between mb-4">
          <div>
            <span class="val-badge text-[9px] mb-1 block" :style="{ background: weapon.color + '20', color: weapon.color }">
              {{ weapon.type }}
            </span>
            <h3 class="text-val-text-primary font-heading font-bold text-xl tracking-wider">{{ weapon.name }}</h3>
          </div>
          <div class="text-right">
            <p class="stat-number text-2xl" :style="{ color: weapon.color }">{{ weapon.kills }}</p>
            <p class="section-title">Kills</p>
          </div>
        </div>

        <div class="grid grid-cols-3 gap-3 mb-4">
          <div class="text-center bg-val-bg rounded-sm p-2">
            <p class="section-title mb-0.5 text-[9px]">KDR</p>
            <p class="font-heading font-bold text-sm text-val-text-primary">{{ weapon.kdr }}</p>
          </div>
          <div class="text-center bg-val-bg rounded-sm p-2">
            <p class="section-title mb-0.5 text-[9px]">HS%</p>
            <p class="font-heading font-bold text-sm text-val-yellow">{{ weapon.headshotPct }}%</p>
          </div>
          <div class="text-center bg-val-bg rounded-sm p-2">
            <p class="section-title mb-0.5 text-[9px]">Matches</p>
            <p class="font-heading font-bold text-sm text-val-text-primary">{{ weapon.matches }}</p>
          </div>
        </div>

        <!-- Avg damage bar -->
        <div>
          <div class="flex justify-between mb-1">
            <span class="section-title text-[9px]">Avg Damage</span>
            <span class="font-heading font-bold text-xs" :style="{ color: weapon.color }">{{ weapon.avgDamage }}</span>
          </div>
          <div class="h-1.5 bg-val-border rounded-full overflow-hidden">
            <div
              class="h-full rounded-full"
              :style="{ width: `${(weapon.avgDamage / 300) * 100}%`, background: weapon.color }"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const weaponsFromApi = useValorantWeapons()
const fallback = useWeapons()
const weapons = computed(() => (weaponsFromApi.value?.length ? weaponsFromApi.value : fallback))
</script>
