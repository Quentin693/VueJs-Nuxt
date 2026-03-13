<template>
  <!-- Outer wrapper - hauteur totale = nb chambres × 100vh -->
  <div ref="sectionWrapper" id="rooms" :style="{ height: `${rooms.length * 100}vh` }" class="relative">

    <!-- Sticky container qui colle pendant tout le scroll -->
    <div class="sticky top-0 h-screen overflow-hidden bg-hotel-dark-green">

      <!-- Images — empilées, on révèle la courante avec clip-path -->
      <div class="absolute inset-0">
        <div
          v-for="(room, i) in rooms"
          :key="room.id"
          class="absolute inset-0 transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.77,0,0.175,1)]"
          :style="{ clipPath: i <= currentRoom ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }"
        >
          <img
            :src="room.image"
            :alt="room.name"
            class="absolute inset-0 w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-r from-hotel-dark-green/80 via-hotel-dark-green/30 to-transparent" />
        </div>
      </div>

      <!-- Contenu principal -->
      <div class="relative z-10 h-full flex flex-col justify-between px-8 lg:px-16 py-10 lg:py-14">

        <!-- Header -->
        <div class="flex justify-between items-start">
          <div>
            <span class="text-white/40 text-[10px] tracking-[0.4em] uppercase font-serif">Emily Hotel, 2022</span>
          </div>
          <div class="text-center">
            <span class="text-white/60 text-[10px] tracking-[0.4em] uppercase font-serif">(Rooms)</span>
          </div>
          <div class="text-right">
            <p class="text-white/40 text-[10px] tracking-[0.2em] uppercase font-serif">Photos by YOD Group</p>
            <p class="text-white/40 text-[10px] tracking-[0.2em] uppercase font-serif">& Yevhenii Avramenko</p>
          </div>
        </div>

        <!-- Zone centrale : titre + infos -->
        <div class="grid grid-cols-12 gap-6 items-end">

          <!-- Titre grande chambre (gauche) -->
          <div class="col-span-12 lg:col-span-7">
            <div class="overflow-hidden mb-3">
              <p
                class="text-white/50 text-[10px] tracking-[0.5em] uppercase font-serif transition-all duration-700"
                :key="'cat-' + currentRoom"
              >
                {{ rooms[currentRoom].category }}
              </p>
            </div>

            <div class="overflow-hidden">
              <Transition name="title-up" mode="out-in">
                <h2
                  :key="'title-' + currentRoom"
                  class="font-display text-white text-5xl md:text-7xl lg:text-[6rem] tracking-[0.05em] leading-[0.9] uppercase"
                >
                  <span class="block">{{ rooms[currentRoom].titleLine1 }}</span>
                  <span class="block text-outline-white">{{ rooms[currentRoom].titleLine2 }}</span>
                </h2>
              </Transition>
            </div>
          </div>

          <!-- Infos chambre (droite) -->
          <div class="col-span-12 lg:col-span-5 lg:col-start-8">
            <Transition name="fade-up" mode="out-in">
              <div :key="'info-' + currentRoom" class="space-y-6">
                <!-- Description -->
                <p class="text-white/60 text-sm leading-relaxed font-serif max-w-sm">
                  {{ rooms[currentRoom].description }}
                </p>

                <!-- Équipements en grille -->
                <div class="grid grid-cols-2 gap-x-6 gap-y-2">
                  <div
                    v-for="amenity in rooms[currentRoom].amenities"
                    :key="amenity"
                    class="flex items-center gap-2 text-white/70 text-[10px] tracking-[0.25em] uppercase font-serif"
                  >
                    <span class="w-1 h-1 bg-hotel-light-green rounded-full flex-shrink-0" />
                    {{ amenity }}
                  </div>
                </div>

                <!-- Prix + CTA -->
                <div class="flex items-center gap-5 pt-2">
                  <span class="text-white font-display text-3xl tracking-wider">{{ rooms[currentRoom].price }}</span>
                  <span class="text-white/40 text-[9px] tracking-[0.3em] uppercase font-serif">per night</span>
                  <NuxtLink
                    to="/booking"
                    class="ml-auto border border-white/30 text-white text-[10px] tracking-[0.35em] uppercase font-serif px-6 py-3 hover:bg-white hover:text-hotel-dark-green transition-all duration-500 group flex items-center gap-2"
                  >
                    Book Now
                    <svg class="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Footer : navigation + progress -->
        <div class="flex items-center justify-between">

          <!-- Compteur -->
          <div class="flex items-center gap-4">
            <span class="text-white font-display text-4xl leading-none">{{ String(currentRoom + 1).padStart(2, '0') }}</span>
            <div class="flex flex-col gap-0.5">
              <span class="text-white/30 text-[9px] tracking-[0.3em] uppercase font-serif">of</span>
              <span class="text-white/30 text-[9px] tracking-[0.3em] uppercase font-serif">{{ String(rooms.length).padStart(2, '0') }}</span>
            </div>
          </div>

          <!-- Barre de progression -->
          <div class="flex-1 mx-10 relative">
            <div class="h-px bg-white/15 w-full" />
            <div
              class="absolute top-0 left-0 h-px bg-white transition-all duration-700 ease-out"
              :style="{ width: `${((currentRoom) / (rooms.length - 1)) * 100}%` }"
            />
            <!-- Points -->
            <div class="absolute top-0 left-0 w-full flex justify-between -translate-y-1/2">
              <button
                v-for="(_, i) in rooms"
                :key="i"
                class="w-1.5 h-1.5 rounded-full transition-all duration-500"
                :class="i <= currentRoom ? 'bg-white scale-110' : 'bg-white/25'"
                @click="goToRoom(i)"
              />
            </div>
          </div>

          <!-- Scroll hint -->
          <div class="flex items-center gap-3 text-white/40">
            <svg class="w-4 h-4 animate-bounce-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 9l-7 7-7-7" />
            </svg>
            <span class="text-[9px] tracking-[0.4em] uppercase font-serif">{{ currentRoom < rooms.length - 1 ? 'Scroll' : 'Continue' }}</span>
          </div>
        </div>
      </div>

      <!-- Indicateurs latéraux (thumbnails) -->
      <div class="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden xl:flex flex-col gap-3">
        <button
          v-for="(room, i) in rooms"
          :key="room.id"
          class="group relative overflow-hidden transition-all duration-500"
          :class="i === currentRoom ? 'w-14 h-14 ring-1 ring-white' : 'w-10 h-10 opacity-40 hover:opacity-70'"
          @click="goToRoom(i)"
        >
          <img :src="room.thumb" :alt="room.name" class="w-full h-full object-cover" />
          <div v-if="i === currentRoom" class="absolute inset-0 bg-hotel-light-green/20" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const sectionWrapper = ref<HTMLElement>()
const currentRoom = ref(0)
const isTransitioning = ref(false)

const rooms = [
  {
    id: 1,
    category: 'Standard Room',
    name: 'King-Size Lake View',
    titleLine1: 'King-Size',
    titleLine2: 'Lake View',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&q=85',
    thumb: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=120&q=70',
    price: '$200',
    description: 'Elegant room with king-size bed, private balcony and breathtaking lake panorama. Features a freestanding bathtub.',
    amenities: ['King-Size Bed', 'Lake View', 'Balcony', 'Mini-Bar', 'Free WiFi', 'Flat-Screen TV', 'Freestanding Tub', 'Air Conditioning'],
  },
  {
    id: 2,
    category: 'Superior Room',
    name: 'Twin Garden Suite',
    titleLine1: 'Twin',
    titleLine2: 'Garden Suite',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d955e4c47?w=1600&q=85',
    thumb: 'https://images.unsplash.com/photo-1590490360182-c33d955e4c47?w=120&q=70',
    price: '$280',
    description: 'Two queen beds in a serene garden-facing suite. Perfect for families or groups seeking space and comfort.',
    amenities: ['2 Queen Beds', 'Garden View', 'Terrace', 'Mini-Bar', 'Free WiFi', 'Smart TV', 'Rain Shower', 'Concierge'],
  },
  {
    id: 3,
    category: 'Deluxe Room',
    name: 'Panoramic Deluxe',
    titleLine1: 'Panoramic',
    titleLine2: 'Deluxe',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1600&q=85',
    thumb: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=120&q=70',
    price: '$350',
    description: 'Floor-to-ceiling windows frame a stunning 180° panorama. Designed with premium materials and curated artwork.',
    amenities: ['King-Size Bed', '180° View', 'Private Terrace', 'Full Bar', 'Free WiFi', '4K TV', 'Soaking Tub', 'Butler Service'],
  },
  {
    id: 4,
    category: 'Junior Suite',
    name: 'Forest Junior Suite',
    titleLine1: 'Forest',
    titleLine2: 'Junior Suite',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1600&q=85',
    thumb: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=120&q=70',
    price: '$420',
    description: 'Nestled among the treetops, this suite offers total privacy. Includes a separate living area and private forest terrace.',
    amenities: ['King-Size Bed', 'Forest View', 'Living Room', 'Fireplace', 'Free WiFi', 'Sound System', 'Outdoor Shower', 'Sauna'],
  },
  {
    id: 5,
    category: 'Suite',
    name: 'Executive Suite',
    titleLine1: 'Executive',
    titleLine2: 'Suite',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1600&q=85',
    thumb: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=120&q=70',
    price: '$580',
    description: 'An expansive suite combining contemporary design with timeless luxury. Ideal for extended stays.',
    amenities: ['Super King Bed', 'City & Lake View', '2 Bathrooms', 'Kitchenette', 'Free WiFi', 'Cinema System', 'Jacuzzi', 'Daily Breakfast'],
  },
  {
    id: 6,
    category: 'Presidential',
    name: 'Presidential Suite',
    titleLine1: 'Presidential',
    titleLine2: 'Suite',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1600&q=85',
    thumb: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=120&q=70',
    price: '$950',
    description: 'The pinnacle of luxury — a full-floor suite with private pool, chef\'s kitchen, and dedicated concierge staff.',
    amenities: ['2 Master Bedrooms', 'Private Pool', 'Full Kitchen', 'Dining Room', 'Dedicated Butler', 'Private Gym', 'Helipad Access', 'All Inclusive'],
  },
]

const goToRoom = (index: number) => {
  if (isTransitioning.value) return
  isTransitioning.value = true
  currentRoom.value = index
  setTimeout(() => { isTransitioning.value = false }, 800)
}

onMounted(() => {
  const onScroll = () => {
    if (!sectionWrapper.value) return

    const rect = sectionWrapper.value.getBoundingClientRect()
    const sectionHeight = sectionWrapper.value.offsetHeight
    const windowHeight = window.innerHeight

    // Progress 0→1 dans la section
    const scrolled = -rect.top
    const scrollable = sectionHeight - windowHeight
    const progress = Math.min(Math.max(scrolled / scrollable, 0), 1)

    const newRoom = Math.min(
      Math.floor(progress * rooms.length),
      rooms.length - 1
    )

    if (newRoom !== currentRoom.value && !isTransitioning.value) {
      goToRoom(newRoom)
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', onScroll))
})
</script>

<style scoped>
.text-outline-white {
  -webkit-text-stroke: 1.5px white;
  -webkit-text-fill-color: transparent;
}

/* Titre entrant depuis le bas */
.title-up-enter-active {
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}
.title-up-leave-active {
  transition: all 0.4s cubic-bezier(0.7, 0, 0.84, 0);
}
.title-up-enter-from {
  opacity: 0;
  transform: translateY(60px);
}
.title-up-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

/* Infos fade + montée */
.fade-up-enter-active {
  transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.1s;
}
.fade-up-leave-active {
  transition: all 0.3s ease;
}
.fade-up-enter-from {
  opacity: 0;
  transform: translateY(30px);
}
.fade-up-leave-to {
  opacity: 0;
  transform: translateY(-15px);
}

@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
}
.animate-bounce-slow {
  animation: bounce-slow 2s ease-in-out infinite;
}
</style>
