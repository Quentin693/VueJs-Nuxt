<template>
  <section id="guest-area" class="bg-hotel-cream relative section-wipe overflow-hidden">

    <!-- Ligne décorative top -->
    <div class="w-full h-px bg-hotel-black/8 reveal" />

    <!-- Section header -->
    <div class="px-8 lg:px-16 pt-16 pb-10 flex flex-col md:flex-row justify-between items-start gap-6">
      <div class="reveal" style="transition-delay: 0.05s">
        <span class="text-hotel-black/35 text-[10px] tracking-[0.45em] uppercase font-serif">Emily Hotel, 2022</span>
      </div>
      <div class="reveal" style="transition-delay: 0.12s">
        <span class="text-hotel-black/55 text-[10px] tracking-[0.45em] uppercase font-serif">(Hotel Objects)</span>
      </div>
      <div class="reveal flex gap-10" style="transition-delay: 0.2s">
        <div>
          <span class="text-hotel-black/35 text-[10px] tracking-[0.35em] uppercase font-serif">(01)</span>
          <span class="text-hotel-black text-[10px] tracking-[0.35em] uppercase font-serif ml-4">Lobby</span>
        </div>
        <div class="text-right">
          <p class="text-hotel-black/35 text-[9px] tracking-[0.25em] uppercase font-serif">Photos by YOD Group</p>
          <p class="text-hotel-black/35 text-[9px] tracking-[0.25em] uppercase font-serif">& Yevhenii Avramenko</p>
        </div>
      </div>
    </div>

    <!-- Titre énorme en arrière-plan -->
    <div class="px-8 lg:px-16 overflow-hidden mb-4">
      <div class="line-animate h-px bg-hotel-black/10" />
    </div>

    <!-- Grille principale -->
    <div class="px-8 lg:px-16 py-14 lg:py-20">
      <div class="grid grid-cols-12 gap-5 lg:gap-8 items-end">

        <!-- Col gauche : image portrait + petite image en dessous -->
        <div class="col-span-12 md:col-span-3 flex flex-col gap-4">
          <div class="overflow-hidden reveal-left" style="transition-delay: 0.1s">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80"
              alt="Hotel staircase"
              class="w-full aspect-[3/4] object-cover hover:scale-[1.04] transition-transform duration-[1.8s]"
            />
          </div>
          <div class="overflow-hidden reveal-left" style="transition-delay: 0.25s">
            <img
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80"
              alt="Hotel detail"
              class="w-full aspect-[4/3] object-cover hover:scale-[1.04] transition-transform duration-[1.8s]"
            />
          </div>
        </div>

        <!-- Col centre : grande image avec titre superposé -->
        <div class="col-span-12 md:col-span-5 relative reveal-scale" style="transition-delay: 0.2s">
          <div class="overflow-hidden bg-hotel-black">
            <img
              src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1000&q=80"
              alt="Hotel lobby"
              class="w-full aspect-[3/4] object-cover opacity-75 hover:opacity-85 hover:scale-[1.03] transition-all duration-[2s]"
            />
          </div>
          <!-- Titre flottant -->
          <div class="absolute inset-0 flex items-center justify-center pointer-events-none px-4">
            <h2 class="font-display text-white text-5xl md:text-6xl lg:text-[5.5rem] tracking-[0.08em] text-center leading-[0.9] uppercase mix-blend-overlay">
              HOTEL<br/>GUEST<br/>AREA
            </h2>
          </div>
          <!-- Badge numéro -->
          <div class="absolute top-4 left-4 w-10 h-10 border border-white/30 flex items-center justify-center">
            <span class="text-white/70 text-[10px] tracking-[0.2em] font-serif">01</span>
          </div>
        </div>

        <!-- Col droite : image + texte -->
        <div class="col-span-12 md:col-span-4 flex flex-col gap-4">
          <div class="overflow-hidden reveal-right" style="transition-delay: 0.3s">
            <img
              src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80"
              alt="Hotel lounge"
              class="w-full aspect-[4/3] object-cover hover:scale-[1.04] transition-transform duration-[1.8s]"
            />
          </div>
          <div class="overflow-hidden reveal-right" style="transition-delay: 0.4s">
            <img
              src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=700&q=80"
              alt="Hotel spa"
              class="w-full aspect-[3/4] object-cover hover:scale-[1.04] transition-transform duration-[1.8s]"
            />
          </div>
        </div>
      </div>

      <!-- Cercle décoratif SVG (repositionné) -->
      <div class="relative pointer-events-none hidden lg:block" style="margin-top: -120px; margin-left: -60px">
        <svg class="w-72 h-72 opacity-60" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="95" stroke="#A1AA82" stroke-width="0.4" class="circle-draw" />
          <circle cx="100" cy="100" r="70" stroke="#A1AA82" stroke-width="0.2" class="circle-draw" style="transition-delay: 0.6s" />
        </svg>
      </div>
    </div>

    <!-- Bloc texte + stats -->
    <div class="px-8 lg:px-16 pb-20 lg:pb-28 grid grid-cols-12 gap-8 items-start">

      <!-- Description -->
      <div class="col-span-12 md:col-span-6">
        <p class="reveal text-hotel-black/55 text-base md:text-lg leading-relaxed font-serif" style="transition-delay: 0.1s">
          The powerful tree permeates five stories. Its organic curves contrast the rigid geometrical
          structure of the hotel, creating a unique architectural dialogue that captivates every guest.
        </p>
      </div>

      <!-- Stats -->
      <div class="col-span-12 md:col-span-6 grid grid-cols-3 gap-6">
        <div
          v-for="(stat, i) in stats"
          :key="stat.label"
          class="reveal"
          :style="{ transitionDelay: `${0.2 + i * 0.1}s` }"
        >
          <div class="text-hotel-black font-display text-4xl lg:text-5xl tracking-tight mb-1">{{ stat.value }}</div>
          <div class="text-hotel-black/40 text-[9px] tracking-[0.35em] uppercase font-serif">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { value: '08', label: 'Room Types' },
  { value: '5★', label: 'Rating' },
  { value: '24h', label: 'Concierge' },
]
</script>
