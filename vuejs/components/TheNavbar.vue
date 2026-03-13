<template>
  <nav
    class="fixed top-0 left-0 w-full z-50 transition-all duration-700"
    :class="scrolled ? 'bg-hotel-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'"
  >
    <div class="container mx-auto px-6 lg:px-12 flex items-center justify-between">
      <button
        class="flex items-center gap-3 text-white group"
        @click="menuOpen = !menuOpen"
      >
        <div class="flex flex-col gap-1.5 w-6">
          <span
            class="block h-[1px] bg-white transition-all duration-500"
            :class="menuOpen ? 'rotate-45 translate-y-[4px]' : ''"
          />
          <span
            class="block h-[1px] bg-white transition-all duration-500"
            :class="menuOpen ? '-rotate-45 -translate-y-[3px]' : ''"
          />
        </div>
        <span class="text-xs tracking-[0.3em] uppercase font-serif">Menu</span>
      </button>

      <NuxtLink to="/" class="text-white text-xs tracking-[0.4em] uppercase font-serif hover:text-hotel-light-green transition-colors duration-300">
        Emily Hotel
      </NuxtLink>

      <div class="hidden md:flex items-center gap-8">
        <a
          href="/#guest-area"
          class="text-white text-xs tracking-[0.3em] uppercase font-serif hover:text-hotel-light-green transition-colors duration-300"
        >
          Our Locations
        </a>
        <NuxtLink
          to="/booking"
          class="text-white text-xs tracking-[0.3em] uppercase font-serif border border-white/30 px-6 py-2.5 hover:bg-white hover:text-hotel-black transition-all duration-500"
        >
          Book Now
        </NuxtLink>
      </div>
    </div>

    <!-- Full screen menu overlay -->
    <Transition name="menu">
      <div
        v-if="menuOpen"
        class="fixed inset-0 bg-hotel-dark-green z-40 flex items-center justify-center"
      >
        <div class="text-center space-y-8">
          <component
            v-for="(item, i) in menuItems"
            :key="item.label"
            :is="item.isRoute ? resolveComponent('NuxtLink') : 'a'"
            :to="item.isRoute ? item.href : undefined"
            :href="!item.isRoute ? item.href : undefined"
            class="block text-white font-display text-5xl md:text-7xl tracking-wider hover:text-hotel-light-green transition-colors duration-300"
            :style="{ transitionDelay: `${i * 0.1}s` }"
            @click="menuOpen = false"
          >
            {{ item.label }}
          </component>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
const scrolled = ref(false)
const menuOpen = ref(false)

const menuItems = [
  { label: 'Home', href: '/', isRoute: true },
  { label: 'Guest Area', href: '/#guest-area', isRoute: false },
  { label: 'Rooms', href: '/#rooms', isRoute: false },
  { label: 'Book Now', href: '/booking', isRoute: true },
]

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 80
  }, { passive: true })
})
</script>

<style scoped>
.menu-enter-active {
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.menu-leave-active {
  transition: all 0.4s cubic-bezier(0.7, 0, 0.84, 0);
}
.menu-enter-from {
  opacity: 0;
  clip-path: circle(0% at top left);
}
.menu-leave-to {
  opacity: 0;
  clip-path: circle(0% at top left);
}
.menu-enter-to,
.menu-leave-from {
  clip-path: circle(150% at top left);
}
</style>
