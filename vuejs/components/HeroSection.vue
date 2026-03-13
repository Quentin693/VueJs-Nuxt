<template>
  <section id="hero" class="relative h-screen w-full overflow-hidden">
    <!-- Background image -->
    <div class="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
        alt="Grand Emily Hotel Lobby"
        class="w-full h-full object-cover parallax"
        data-speed="0.15"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-hotel-black/40 via-hotel-black/20 to-hotel-black/60" />
    </div>

    <!-- Content -->
    <div class="relative z-10 h-full flex flex-col items-center justify-center px-6">
      <!-- Hotel title -->
      <div class="text-center mb-12 overflow-hidden">
        <h1
          ref="titleRef"
          class="font-display text-3xl md:text-4xl lg:text-6xl text-white tracking-[0.2em] leading-none char-reveal"
        >
          <span
            v-for="(char, i) in titleChars"
            :key="i"
            :style="{ animationDelay: `${0.8 + i * 0.05}s` }"
          >{{ char === ' ' ? '\u00A0' : char }}</span>
        </h1>
      </div>

      <!-- Booking bar -->
      <div class="reveal w-full max-w-4xl" style="transition-delay: 1.2s">
        <!-- Fields row -->
        <div class="flex flex-col md:flex-row">
          <!-- Dates -->
          <div
            class="booking-field group flex-1 relative flex flex-col justify-center px-6 py-5 border border-white/20 md:border-r-0 cursor-pointer hover:bg-white/10 transition-colors duration-300"
            @click="datesOpen = !datesOpen"
          >
            <span class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif mb-1.5">Dates</span>
            <div class="flex items-center justify-between gap-3">
              <span class="text-white text-sm font-serif tracking-wider truncate">{{ selectedDates || 'Check in — Check out' }}</span>
              <svg class="w-3 h-3 text-white/50 flex-shrink-0 transition-transform duration-300" :class="datesOpen ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <!-- Dropdown dates -->
            <Transition name="dropdown">
              <div v-if="datesOpen" class="absolute top-full left-0 right-0 mt-px bg-hotel-black border border-white/15 z-20 p-5">
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="text-white/40 text-[9px] tracking-[0.3em] uppercase font-serif block mb-2">Check In</label>
                    <input type="date" v-model="checkIn" class="bg-transparent border-b border-white/20 text-white text-xs font-serif py-1.5 w-full outline-none focus:border-white transition-colors" />
                  </div>
                  <div>
                    <label class="text-white/40 text-[9px] tracking-[0.3em] uppercase font-serif block mb-2">Check Out</label>
                    <input type="date" v-model="checkOut" class="bg-transparent border-b border-white/20 text-white text-xs font-serif py-1.5 w-full outline-none focus:border-white transition-colors" />
                  </div>
                </div>
              </div>
            </Transition>
          </div>

          <!-- Rooms -->
          <div
            class="booking-field group flex-[0_0_auto] w-full md:w-44 relative flex flex-col justify-center px-6 py-5 border border-white/20 md:border-r-0 cursor-pointer hover:bg-white/10 transition-colors duration-300"
            @click="roomsOpen = !roomsOpen"
          >
            <span class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif mb-1.5">Rooms</span>
            <div class="flex items-center justify-between gap-3">
              <span class="text-white text-sm font-serif tracking-wider">{{ selectedRooms }} Room{{ selectedRooms > 1 ? 's' : '' }}</span>
              <svg class="w-3 h-3 text-white/50 flex-shrink-0 transition-transform duration-300" :class="roomsOpen ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <Transition name="dropdown">
              <div v-if="roomsOpen" class="absolute top-full left-0 right-0 mt-px bg-hotel-black border border-white/15 z-20 py-2">
                <button
                  v-for="n in 5"
                  :key="n"
                  class="w-full text-left px-5 py-2.5 text-white/60 text-xs font-serif tracking-[0.2em] hover:text-white hover:bg-white/5 transition-colors duration-200"
                  :class="selectedRooms === n ? 'text-white' : ''"
                  @click.stop="selectedRooms = n; roomsOpen = false"
                >
                  {{ n }} Room{{ n > 1 ? 's' : '' }}
                </button>
              </div>
            </Transition>
          </div>

          <!-- Adults / Children -->
          <div
            class="booking-field group flex-[0_0_auto] w-full md:w-52 relative flex flex-col justify-center px-6 py-5 border border-white/20 md:border-r-0 cursor-pointer hover:bg-white/10 transition-colors duration-300"
            @click="guestsOpen = !guestsOpen"
          >
            <span class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif mb-1.5">Adults / Children</span>
            <div class="flex items-center justify-between gap-3">
              <span class="text-white text-sm font-serif tracking-wider">{{ adults }} Adults, {{ children }} Children</span>
              <svg class="w-3 h-3 text-white/50 flex-shrink-0 transition-transform duration-300" :class="guestsOpen ? 'rotate-180' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <Transition name="dropdown">
              <div v-if="guestsOpen" class="absolute top-full left-0 right-0 mt-px bg-hotel-black border border-white/15 z-20 p-5 space-y-4">
                <div class="flex items-center justify-between">
                  <span class="text-white/60 text-[10px] tracking-[0.3em] uppercase font-serif">Adults</span>
                  <div class="flex items-center gap-4">
                    <button class="w-6 h-6 border border-white/20 text-white/60 hover:text-white hover:border-white text-xs flex items-center justify-center transition-colors" @click.stop="adults = Math.max(1, adults - 1)">−</button>
                    <span class="text-white text-sm font-serif w-4 text-center">{{ adults }}</span>
                    <button class="w-6 h-6 border border-white/20 text-white/60 hover:text-white hover:border-white text-xs flex items-center justify-center transition-colors" @click.stop="adults++">+</button>
                  </div>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-white/60 text-[10px] tracking-[0.3em] uppercase font-serif">Children</span>
                  <div class="flex items-center gap-4">
                    <button class="w-6 h-6 border border-white/20 text-white/60 hover:text-white hover:border-white text-xs flex items-center justify-center transition-colors" @click.stop="children = Math.max(0, children - 1)">−</button>
                    <span class="text-white text-sm font-serif w-4 text-center">{{ children }}</span>
                    <button class="w-6 h-6 border border-white/20 text-white/60 hover:text-white hover:border-white text-xs flex items-center justify-center transition-colors" @click.stop="children++">+</button>
                  </div>
                </div>
              </div>
            </Transition>
          </div>

          <!-- CTA Button -->
          <NuxtLink
            to="/booking"
            class="group flex items-center justify-center gap-3 bg-white/10 border border-white/20 hover:bg-white text-white hover:text-hotel-black transition-all duration-500 px-8 py-5 whitespace-nowrap font-serif text-xs tracking-[0.35em] uppercase"
          >
            Let's Go
            <svg
              class="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Description text -->
    <div class="absolute bottom-0 left-0 right-0 z-10 px-6 lg:px-12 pb-8">
      <p class="reveal text-white/70 text-xs md:text-sm leading-relaxed max-w-4xl mx-auto text-center font-serif tracking-wide" style="transition-delay: 1.6s">
        Grand Emily Hotel is part of the new Emily Resort in Vynniky town near Lviv. The large-scale installation
        with the hung-up sycamore in the hotel atrium is the iconic image of the whole complex. Hotel guests can
        lie on a round leather pouf in the hall and get a unique emotional experience of contemplating the tree from under its roots.
      </p>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 right-12 z-10 reveal" style="transition-delay: 2s">
      <div class="flex flex-col items-center gap-2">
        <span class="text-white/40 text-[10px] tracking-[0.3em] uppercase font-serif rotate-90 origin-center mb-4">Scroll</span>
        <div class="w-px h-12 bg-white/30 relative overflow-hidden">
          <div class="w-full h-1/2 bg-white animate-scroll-line" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const titleRef = ref<HTMLElement>()
const titleChars = 'GRAND EMILY HOTEL'.split('')

const datesOpen = ref(false)
const roomsOpen = ref(false)
const guestsOpen = ref(false)

const checkIn = ref('')
const checkOut = ref('')
const selectedRooms = ref(1)
const adults = ref(2)
const children = ref(0)

const selectedDates = computed(() => {
  if (!checkIn.value && !checkOut.value) return ''
  const formatDate = (d: string) => {
    if (!d) return '...'
    const date = new Date(d)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }
  return `${formatDate(checkIn.value)} — ${formatDate(checkOut.value)}`
})

const closeAll = () => {
  datesOpen.value = false
  roomsOpen.value = false
  guestsOpen.value = false
}

onMounted(() => {
  setTimeout(() => {
    titleRef.value?.classList.add('active')
  }, 500)

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (!target.closest('.booking-field')) closeAll()
  })
})
</script>

<style scoped>
@keyframes scroll-line {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(200%); }
}
.animate-scroll-line {
  animation: scroll-line 2s ease-in-out infinite;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
