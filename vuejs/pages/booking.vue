<template>
  <div class="min-h-screen bg-hotel-cream">

    <!-- Hero booking -->
    <div class="relative h-[45vh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
        alt="Grand Emily Hotel"
        class="w-full h-full object-cover scale-105"
      />
      <div class="absolute inset-0 bg-hotel-black/55" />
      <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <p class="text-hotel-light-green text-[10px] tracking-[0.6em] uppercase font-serif mb-4 reveal">
          Grand Emily Hotel
        </p>
        <h1 class="font-display text-white text-5xl md:text-7xl lg:text-8xl tracking-[0.1em] leading-none reveal" style="transition-delay: 0.1s">
          Book Your Stay
        </h1>
        <div class="mt-6 w-12 h-px bg-hotel-light-green reveal" style="transition-delay: 0.2s" />
      </div>
      <!-- Back link -->
      <NuxtLink
        to="/"
        class="absolute top-8 left-8 flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-300 group"
      >
        <svg class="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
        </svg>
        <span class="text-[10px] tracking-[0.35em] uppercase font-serif">Back</span>
      </NuxtLink>
    </div>

    <!-- Formulaire principal -->
    <div class="max-w-6xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
      <div class="grid grid-cols-12 gap-8 lg:gap-16">

        <!-- Colonne formulaire -->
        <div class="col-span-12 lg:col-span-7">

          <!-- Étape 1 : Dates & Séjour -->
          <div class="mb-14 reveal">
            <div class="flex items-center gap-4 mb-8">
              <span class="w-8 h-8 border border-hotel-green/40 flex items-center justify-center text-hotel-green text-[10px] tracking-[0.2em] font-serif">01</span>
              <h2 class="font-display text-hotel-black text-2xl tracking-[0.12em] uppercase">Dates & Stay</h2>
            </div>

            <div class="grid grid-cols-2 gap-5">
              <div class="col-span-2 md:col-span-1">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Check In</label>
                <input
                  v-model="form.checkIn"
                  type="date"
                  class="booking-field-input"
                  :min="today"
                />
              </div>
              <div class="col-span-2 md:col-span-1">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Check Out</label>
                <input
                  v-model="form.checkOut"
                  type="date"
                  class="booking-field-input"
                  :min="form.checkIn || today"
                />
              </div>
              <div class="col-span-2 md:col-span-1">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Adults</label>
                <div class="flex items-center border-b border-hotel-black/20 pb-3 gap-4">
                  <button class="stepper-btn" @click="form.adults = Math.max(1, form.adults - 1)">−</button>
                  <span class="font-display text-hotel-black text-xl w-6 text-center">{{ form.adults }}</span>
                  <button class="stepper-btn" @click="form.adults++">+</button>
                </div>
              </div>
              <div class="col-span-2 md:col-span-1">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Children</label>
                <div class="flex items-center border-b border-hotel-black/20 pb-3 gap-4">
                  <button class="stepper-btn" @click="form.children = Math.max(0, form.children - 1)">−</button>
                  <span class="font-display text-hotel-black text-xl w-6 text-center">{{ form.children }}</span>
                  <button class="stepper-btn" @click="form.children++">+</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Séparateur -->
          <div class="h-px bg-hotel-black/8 mb-14 line-animate" />

          <!-- Étape 2 : Choix de la chambre -->
          <div class="mb-14 reveal">
            <div class="flex items-center gap-4 mb-8">
              <span class="w-8 h-8 border border-hotel-green/40 flex items-center justify-center text-hotel-green text-[10px] tracking-[0.2em] font-serif">02</span>
              <h2 class="font-display text-hotel-black text-2xl tracking-[0.12em] uppercase">Select Room</h2>
            </div>

            <div class="space-y-3">
              <label
                v-for="room in rooms"
                :key="room.id"
                class="flex gap-4 p-4 border cursor-pointer transition-all duration-400 group"
                :class="form.roomId === room.id
                  ? 'border-hotel-green bg-hotel-green/5'
                  : 'border-hotel-black/10 hover:border-hotel-green/40 hover:bg-hotel-green/3'"
              >
                <input
                  type="radio"
                  :value="room.id"
                  v-model="form.roomId"
                  class="sr-only"
                />
                <!-- Image miniature -->
                <div class="w-20 h-20 flex-shrink-0 overflow-hidden">
                  <img :src="room.thumb" :alt="room.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <!-- Infos -->
                <div class="flex-1 min-w-0">
                  <div class="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <p class="text-hotel-black/40 text-[9px] tracking-[0.35em] uppercase font-serif">{{ room.category }}</p>
                      <h3 class="font-display text-hotel-black text-lg tracking-[0.06em] leading-tight">{{ room.name }}</h3>
                    </div>
                    <div class="text-right flex-shrink-0">
                      <span class="font-display text-hotel-green text-xl">{{ room.price }}</span>
                      <p class="text-hotel-black/35 text-[9px] tracking-[0.2em] font-serif">/ night</p>
                    </div>
                  </div>
                  <div class="flex flex-wrap gap-x-4 gap-y-0.5 mt-2">
                    <span v-for="tag in room.tags" :key="tag" class="text-hotel-black/40 text-[9px] tracking-[0.25em] uppercase font-serif">
                      · {{ tag }}
                    </span>
                  </div>
                </div>
                <!-- Check indicator -->
                <div
                  class="flex-shrink-0 w-5 h-5 border rounded-full flex items-center justify-center self-center transition-all duration-300"
                  :class="form.roomId === room.id ? 'border-hotel-green bg-hotel-green' : 'border-hotel-black/20'"
                >
                  <svg v-if="form.roomId === room.id" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </label>
            </div>
          </div>

          <!-- Séparateur -->
          <div class="h-px bg-hotel-black/8 mb-14 line-animate" />

          <!-- Étape 3 : Extras -->
          <div class="mb-14 reveal">
            <div class="flex items-center gap-4 mb-8">
              <span class="w-8 h-8 border border-hotel-green/40 flex items-center justify-center text-hotel-green text-[10px] tracking-[0.2em] font-serif">03</span>
              <h2 class="font-display text-hotel-black text-2xl tracking-[0.12em] uppercase">Extras</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <label
                v-for="extra in extras"
                :key="extra.id"
                class="flex items-center gap-4 p-4 border cursor-pointer transition-all duration-300"
                :class="form.extras.includes(extra.id)
                  ? 'border-hotel-green bg-hotel-green/5'
                  : 'border-hotel-black/10 hover:border-hotel-green/30'"
              >
                <input type="checkbox" :value="extra.id" v-model="form.extras" class="sr-only" />
                <div
                  class="w-5 h-5 border flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  :class="form.extras.includes(extra.id) ? 'border-hotel-green bg-hotel-green' : 'border-hotel-black/20'"
                >
                  <svg v-if="form.extras.includes(extra.id)" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div class="flex-1">
                  <p class="text-hotel-black text-sm font-serif tracking-wide">{{ extra.name }}</p>
                  <p class="text-hotel-black/40 text-[9px] tracking-[0.25em] uppercase font-serif">{{ extra.desc }}</p>
                </div>
                <span class="text-hotel-black/50 text-xs font-serif tracking-wider">+{{ extra.price }}</span>
              </label>
            </div>
          </div>

          <!-- Séparateur -->
          <div class="h-px bg-hotel-black/8 mb-14 line-animate" />

          <!-- Étape 4 : Informations personnelles -->
          <div class="mb-14 reveal">
            <div class="flex items-center gap-4 mb-8">
              <span class="w-8 h-8 border border-hotel-green/40 flex items-center justify-center text-hotel-green text-[10px] tracking-[0.2em] font-serif">04</span>
              <h2 class="font-display text-hotel-black text-2xl tracking-[0.12em] uppercase">Your Details</h2>
            </div>

            <div class="grid grid-cols-2 gap-5">
              <div>
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">First Name</label>
                <input v-model="form.firstName" type="text" placeholder="John" class="booking-field-input" />
              </div>
              <div>
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Last Name</label>
                <input v-model="form.lastName" type="text" placeholder="Doe" class="booking-field-input" />
              </div>
              <div class="col-span-2">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Email</label>
                <input v-model="form.email" type="email" placeholder="john.doe@email.com" class="booking-field-input" />
              </div>
              <div class="col-span-2 md:col-span-1">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Phone</label>
                <input v-model="form.phone" type="tel" placeholder="+1 234 567 890" class="booking-field-input" />
              </div>
              <div class="col-span-2 md:col-span-1">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Country</label>
                <select v-model="form.country" class="booking-field-input bg-transparent">
                  <option value="">Select country</option>
                  <option v-for="c in countries" :key="c">{{ c }}</option>
                </select>
              </div>
              <div class="col-span-2">
                <label class="block text-hotel-black/40 text-[9px] tracking-[0.45em] uppercase font-serif mb-3">Special Requests</label>
                <textarea
                  v-model="form.requests"
                  rows="3"
                  placeholder="Any dietary requirements, accessibility needs, or special occasions..."
                  class="booking-field-input resize-none w-full"
                />
              </div>
            </div>
          </div>

          <!-- Submit -->
          <button
            class="w-full group flex items-center justify-center gap-4 bg-hotel-green text-white py-5 font-serif text-xs tracking-[0.5em] uppercase hover:bg-hotel-dark-green transition-all duration-500 reveal"
            @click="submitBooking"
          >
            <span>Confirm Reservation</span>
            <svg class="w-4 h-4 transition-transform duration-500 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <!-- Colonne récapitulatif (sticky) -->
        <div class="col-span-12 lg:col-span-5">
          <div class="sticky top-28 reveal" style="transition-delay: 0.3s">
            <div class="bg-hotel-green p-8">

              <p class="text-hotel-light-green text-[9px] tracking-[0.5em] uppercase font-serif mb-6">Summary</p>

              <!-- Chambre sélectionnée -->
              <div v-if="selectedRoom" class="mb-6">
                <div class="overflow-hidden mb-4">
                  <img :src="selectedRoom.image" :alt="selectedRoom.name" class="w-full aspect-[16/7] object-cover" />
                </div>
                <p class="text-white/50 text-[9px] tracking-[0.4em] uppercase font-serif">{{ selectedRoom.category }}</p>
                <h3 class="font-display text-white text-2xl tracking-[0.08em] mt-1">{{ selectedRoom.name }}</h3>
              </div>
              <div v-else class="mb-6 border border-white/10 p-5 text-center">
                <p class="text-white/30 text-[10px] tracking-[0.3em] uppercase font-serif">No room selected</p>
              </div>

              <!-- Dates -->
              <div class="border-t border-white/10 pt-5 mb-5 space-y-3">
                <div class="flex justify-between items-center">
                  <span class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif">Check In</span>
                  <span class="text-white text-xs font-serif tracking-wider">{{ form.checkIn ? formatDate(form.checkIn) : '—' }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif">Check Out</span>
                  <span class="text-white text-xs font-serif tracking-wider">{{ form.checkOut ? formatDate(form.checkOut) : '—' }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif">Guests</span>
                  <span class="text-white text-xs font-serif tracking-wider">{{ form.adults }} Adults{{ form.children ? `, ${form.children} Children` : '' }}</span>
                </div>
                <div v-if="nightCount > 0" class="flex justify-between items-center">
                  <span class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif">Nights</span>
                  <span class="text-white text-xs font-serif tracking-wider">{{ nightCount }}</span>
                </div>
              </div>

              <!-- Extras sélectionnés -->
              <div v-if="selectedExtras.length" class="border-t border-white/10 pt-5 mb-5">
                <p class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif mb-3">Extras</p>
                <div v-for="e in selectedExtras" :key="e.id" class="flex justify-between items-center mb-2">
                  <span class="text-white/70 text-xs font-serif">{{ e.name }}</span>
                  <span class="text-white/70 text-xs font-serif">+{{ e.price }}</span>
                </div>
              </div>

              <!-- Total -->
              <div class="border-t border-white/10 pt-5">
                <div class="flex justify-between items-end">
                  <div>
                    <p class="text-white/50 text-[9px] tracking-[0.35em] uppercase font-serif mb-1">Estimated Total</p>
                    <p class="text-white/40 text-[9px] font-serif">taxes & fees included</p>
                  </div>
                  <div class="text-right">
                    <span class="font-display text-white text-4xl tracking-wide">{{ totalPrice > 0 ? `$${totalPrice}` : '—' }}</span>
                  </div>
                </div>
              </div>

              <!-- Avantages -->
              <div class="mt-8 space-y-3 border-t border-white/10 pt-6">
                <div v-for="benefit in benefits" :key="benefit" class="flex items-center gap-3">
                  <svg class="w-3.5 h-3.5 text-hotel-light-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-white/50 text-[9px] tracking-[0.25em] uppercase font-serif">{{ benefit }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Confirmation modal -->
    <Transition name="modal">
      <div v-if="confirmed" class="fixed inset-0 z-50 flex items-center justify-center bg-hotel-black/80 backdrop-blur-sm px-6">
        <div class="bg-hotel-cream max-w-md w-full p-10 text-center relative">
          <div class="w-14 h-14 border border-hotel-green rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-6 h-6 text-hotel-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <p class="text-hotel-black/40 text-[9px] tracking-[0.5em] uppercase font-serif mb-3">Booking Confirmed</p>
          <h2 class="font-display text-hotel-black text-4xl tracking-[0.1em] mb-4">Thank You,<br/>{{ form.firstName || 'Guest' }}</h2>
          <p class="text-hotel-black/50 text-sm font-serif leading-relaxed mb-8">
            Your reservation has been received. A confirmation email will be sent to <strong>{{ form.email || 'your inbox' }}</strong>.
          </p>
          <div class="flex gap-3">
            <NuxtLink to="/" class="flex-1 border border-hotel-green text-hotel-green text-[10px] tracking-[0.4em] uppercase font-serif py-4 text-center hover:bg-hotel-green hover:text-white transition-all duration-500">
              Back to Home
            </NuxtLink>
            <button @click="confirmed = false" class="flex-1 bg-hotel-green text-white text-[10px] tracking-[0.4em] uppercase font-serif py-4 hover:bg-hotel-dark-green transition-all duration-500">
              View Booking
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
useScrollReveal()

const today = new Date().toISOString().split('T')[0]

const form = reactive({
  checkIn: '',
  checkOut: '',
  adults: 2,
  children: 0,
  roomId: 1,
  extras: [] as number[],
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  country: '',
  requests: '',
})

const confirmed = ref(false)

const rooms = [
  {
    id: 1,
    category: 'Standard Room',
    name: 'King-Size Lake View',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=120&q=70',
    price: '$200',
    priceNum: 200,
    tags: ['King Bed', 'Lake View', 'Balcony', 'Bathtub'],
  },
  {
    id: 2,
    category: 'Superior Room',
    name: 'Twin Garden Suite',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d955e4c47?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1590490360182-c33d955e4c47?w=120&q=70',
    price: '$280',
    priceNum: 280,
    tags: ['2 Queen Beds', 'Garden View', 'Terrace'],
  },
  {
    id: 3,
    category: 'Deluxe Room',
    name: 'Panoramic Deluxe',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=120&q=70',
    price: '$350',
    priceNum: 350,
    tags: ['King Bed', '180° View', 'Private Terrace', 'Butler'],
  },
  {
    id: 4,
    category: 'Junior Suite',
    name: 'Forest Junior Suite',
    image: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=120&q=70',
    price: '$420',
    priceNum: 420,
    tags: ['King Bed', 'Forest View', 'Living Room', 'Sauna'],
  },
  {
    id: 5,
    category: 'Suite',
    name: 'Executive Suite',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=120&q=70',
    price: '$580',
    priceNum: 580,
    tags: ['Super King', 'City & Lake', '2 Bathrooms', 'Jacuzzi'],
  },
  {
    id: 6,
    category: 'Presidential',
    name: 'Presidential Suite',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80',
    thumb: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=120&q=70',
    price: '$950',
    priceNum: 950,
    tags: ['2 Master Bedrooms', 'Private Pool', 'Full Kitchen', 'All Inclusive'],
  },
]

const extras = [
  { id: 1, name: 'Airport Transfer', desc: 'Private car, both ways', price: '$80' , priceNum: 80 },
  { id: 2, name: 'Breakfast Included', desc: 'Daily buffet for all guests', price: '$35/day', priceNum: 35 },
  { id: 3, name: 'Spa Access', desc: 'Full day access to spa & pool', price: '$60/day', priceNum: 60 },
  { id: 4, name: 'Late Check-out', desc: 'Stay until 4PM', price: '$50', priceNum: 50 },
  { id: 5, name: 'Romance Package', desc: 'Champagne, flowers & turn-down', price: '$120', priceNum: 120 },
  { id: 6, name: 'Guided Tour', desc: 'Half-day local experience', price: '$90', priceNum: 90 },
]

const benefits = [
  'Free cancellation up to 48h',
  'Best price guaranteed',
  'No credit card required',
  'Instant confirmation',
]

const countries = ['France', 'United States', 'United Kingdom', 'Germany', 'Italy', 'Spain', 'Japan', 'Australia', 'Canada', 'Brazil', 'Other']

const selectedRoom = computed(() => rooms.find(r => r.id === form.roomId))
const selectedExtras = computed(() => extras.filter(e => form.extras.includes(e.id)))

const nightCount = computed(() => {
  if (!form.checkIn || !form.checkOut) return 0
  const d1 = new Date(form.checkIn)
  const d2 = new Date(form.checkOut)
  return Math.max(0, Math.round((d2.getTime() - d1.getTime()) / 86400000))
})

const totalPrice = computed(() => {
  if (!selectedRoom.value || nightCount.value === 0) return 0
  const roomTotal = selectedRoom.value.priceNum * nightCount.value
  const extrasTotal = selectedExtras.value.reduce((sum, e) => sum + e.priceNum, 0)
  return roomTotal + extrasTotal
})

const formatDate = (d: string) => {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const submitBooking = () => {
  confirmed.value = true
}
</script>

<style>
.booking-field-input {
  @apply w-full bg-transparent border-b border-hotel-black/20 text-hotel-black text-sm font-serif
         tracking-wide py-3 outline-none focus:border-hotel-green transition-colors duration-300
         placeholder:text-hotel-black/30;
}

.stepper-btn {
  @apply w-8 h-8 border border-hotel-black/20 text-hotel-black/60 hover:text-hotel-black hover:border-hotel-black/50
         flex items-center justify-center text-lg transition-all duration-200 leading-none;
}
</style>
