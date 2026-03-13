<template>
  <div class="flex h-screen bg-val-bg overflow-hidden p-2 gap-2">

    <!-- Sidebar -->
    <aside class="flex-shrink-0 bg-val-surface rounded-xl border border-val-border flex flex-col transition-all duration-300 z-20 overflow-hidden"
      :class="sidebarOpen ? 'w-52' : 'w-14'"
    >
      <!-- Logo -->
      <div class="px-3.5 py-4 flex items-center gap-2.5 min-h-[56px]">
        <div class="w-7 h-7 flex-shrink-0">
          <svg viewBox="0 0 40 40" fill="none" class="w-full h-full">
            <path d="M2 20 L18 4 L22 8 L10 20 L22 32 L18 36 Z" fill="#FF4655"/>
            <path d="M18 20 L34 4 L38 8 L26 20 L38 32 L34 36 Z" fill="#ECE8E1" opacity="0.8"/>
          </svg>
        </div>
        <Transition name="fade-text">
          <span v-if="sidebarOpen" class="text-val-text-primary font-heading font-bold text-sm tracking-[0.2em] uppercase whitespace-nowrap">
            Valorant
          </span>
        </Transition>
      </div>

      <!-- Nav links -->
      <nav class="flex-1 py-1 space-y-0.5 px-1.5 overflow-y-auto overflow-x-hidden">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="sidebar-link group"
          :class="{ active: $route.path === item.to }"
        >
          <component :is="item.icon" class="w-[18px] h-[18px] flex-shrink-0" />
          <Transition name="fade-text">
            <span v-if="sidebarOpen" class="whitespace-nowrap">{{ item.label }}</span>
          </Transition>
        </NuxtLink>

        <!-- Separator -->
        <div class="border-t border-val-border my-2 mx-2" />

        <!-- Friends -->
        <div v-if="sidebarOpen" class="section-title px-3 mb-1.5 mt-1">Friends</div>
        <div v-for="friend in friends" :key="friend.name" class="sidebar-link">
          <div class="relative flex-shrink-0">
            <div class="w-[18px] h-[18px] rounded-full overflow-hidden">
              <img :src="friend.avatar" :alt="friend.name" class="w-full h-full object-cover" />
            </div>
            <span
              class="absolute -bottom-px -right-px w-[7px] h-[7px] rounded-full border-[1.5px] border-val-surface"
              :class="friend.online ? 'bg-val-green' : 'bg-val-text-muted'"
            />
          </div>
          <Transition name="fade-text">
            <span v-if="sidebarOpen" class="whitespace-nowrap text-xs">{{ friend.name }}</span>
          </Transition>
        </div>
      </nav>

      <!-- Rank + user at bottom -->
      <div class="p-2.5 space-y-2">
        <!-- Rank card -->
        <Transition name="fade-text">
          <div v-if="sidebarOpen" class="bg-gradient-to-br from-[#1A2F4A] to-val-card rounded-lg p-3 text-center border border-val-border/50">
            <img
              src="https://trackercdn.com/cdn/tracker.gg/valorant/icons/tiersv2/23.png"
              class="w-12 h-12 mx-auto mb-1 drop-shadow-lg"
            />
            <p class="text-val-text-primary font-heading font-bold text-sm tracking-wider">Diamond I</p>
            <p class="text-val-text-muted text-[9px] font-heading tracking-wider">Peak Rating</p>
          </div>
        </Transition>

        <!-- User -->
        <div class="flex items-center gap-2.5 px-1">
          <div class="relative w-7 h-7 flex-shrink-0">
            <img
              src="https://media.valorant-api.com/playercards/9fb348bc-41a0-91ad-8a3e-818035c4e561/smallart.png"
              class="w-full h-full rounded-full object-cover border border-val-border"
            />
            <span class="absolute -bottom-px -right-px w-[7px] h-[7px] bg-val-green rounded-full border-[1.5px] border-val-surface" />
          </div>
          <Transition name="fade-text">
            <div v-if="sidebarOpen" class="flex-1 min-w-0">
              <p class="text-val-text-primary text-xs font-heading font-bold truncate">Admin</p>
              <p class="text-val-text-muted text-[9px] font-heading">Level 75</p>
            </div>
          </Transition>
          <Transition name="fade-text">
            <button v-if="sidebarOpen" class="text-val-text-muted hover:text-val-text-primary transition-colors">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="19" r="1" fill="currentColor"/>
              </svg>
            </button>
          </Transition>
        </div>
      </div>
    </aside>

    <!-- Main -->
    <div class="flex-1 flex flex-col overflow-hidden bg-val-surface rounded-xl border border-val-border">

      <!-- Header -->
      <header class="h-14 border-b border-val-border flex items-center px-4 gap-3 flex-shrink-0">
        <button class="text-val-text-muted hover:text-val-text-primary transition-colors" @click="sidebarOpen = !sidebarOpen">
          <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>

        <!-- Search -->
        <div class="flex-1 max-w-xl">
          <div class="relative">
            <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-val-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"/>
            </svg>
            <input
              type="text"
              placeholder="Search items, collections, and users"
              class="w-full bg-val-bg border border-val-border text-val-text-secondary text-xs font-heading tracking-wider pl-9 pr-4 py-2 rounded-lg outline-none focus:border-val-red/40 focus:text-val-text-primary transition-all"
            />
          </div>
        </div>

        <!-- Right icons -->
        <div class="flex items-center gap-2.5">
          <button class="relative text-val-text-muted hover:text-val-text-primary transition-colors">
            <svg class="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
            </svg>
            <span class="absolute -top-1 -right-1 w-3.5 h-3.5 bg-val-red text-white text-[8px] font-bold flex items-center justify-center rounded-full">9</span>
          </button>
          <div class="w-7 h-7 rounded-full overflow-hidden border border-val-border">
            <img src="https://media.valorant-api.com/playercards/9fb348bc-41a0-91ad-8a3e-818035c4e561/smallart.png" class="w-full h-full object-cover" />
          </div>
        </div>
      </header>

      <!-- Page -->
      <main class="flex-1 overflow-y-auto overflow-x-hidden">
        <NuxtPage />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const sidebarOpen = ref(true)

const navItems = [
  { to: '/', label: 'Dashboard', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' })
    ])
  })},
  { to: '/analyses', label: 'Analysis', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' })
    ])
  })},
  { to: '/matches', label: 'Matches', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M13 10V3L4 14h7v7l9-11h-7z' })
    ])
  })},
  { to: '/weapons', label: 'Weapons', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z' })
    ])
  })},
  { to: '/agents', label: 'Agents', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' })
    ])
  })},
  { to: '/maps', label: 'Locations', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z' }),
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M15 11a3 3 0 11-6 0 3 3 0 016 0z' }),
    ])
  })},
  { to: '/ranks', label: 'Rank Timeline', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' })
    ])
  })},
  { to: '/favourites', label: 'Favourites', icon: defineComponent({
    render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
      h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' })
    ])
  })},
]

const friends = [
  { name: 'CyberCrew', online: true, avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=CyberCrew&size=32' },
  { name: 'EliteWolf', online: true, avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=EliteWolf&size=32' },
  { name: 'BlackMage', online: false, avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=BlackMage&size=32' },
  { name: 'TokenTitan', online: false, avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=TokenTitan&size=32' },
]
</script>

<style scoped>
.sidebar-link {
  @apply flex items-center gap-2.5 px-3 py-2 rounded-lg text-val-text-secondary text-[11px] font-heading font-semibold
         tracking-[0.15em] uppercase transition-all duration-200 cursor-pointer select-none;
}
.sidebar-link:hover { @apply bg-val-border/50 text-val-text-primary; }
.sidebar-link.active { @apply bg-val-red/10 text-val-red; }

.fade-text-enter-active, .fade-text-leave-active { transition: opacity 0.2s, transform 0.2s; }
.fade-text-enter-from, .fade-text-leave-to { opacity: 0; transform: translateX(-4px); }
</style>
