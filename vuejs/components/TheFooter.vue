<template>
  <footer class="bg-hotel-black py-16 lg:py-24">
    <div class="container mx-auto px-6 lg:px-12">
      <div class="grid grid-cols-12 gap-8">
        <!-- Logo -->
        <div class="col-span-12 md:col-span-4 reveal">
          <h3 class="font-display text-white text-3xl md:text-4xl tracking-[0.15em] mb-6">
            EMILY<br/>HOTEL
          </h3>
          <p class="text-white/40 text-xs tracking-[0.2em] uppercase font-serif">
            Luxury Resort Experience
          </p>
        </div>

        <!-- Links -->
        <div class="col-span-6 md:col-span-2 reveal" style="transition-delay: 0.1s">
          <h4 class="text-white/60 text-[10px] tracking-[0.3em] uppercase font-serif mb-6">Explore</h4>
          <ul class="space-y-3">
            <li v-for="link in ['Home', 'Rooms', 'Dining', 'Spa']" :key="link">
              <a href="#" class="text-white/40 text-xs tracking-[0.2em] uppercase font-serif hover:text-white transition-colors duration-300">
                {{ link }}
              </a>
            </li>
          </ul>
        </div>

        <div class="col-span-6 md:col-span-2 reveal" style="transition-delay: 0.2s">
          <h4 class="text-white/60 text-[10px] tracking-[0.3em] uppercase font-serif mb-6">Contact</h4>
          <ul class="space-y-3">
            <li v-for="link in ['Email', 'Phone', 'Location', 'Support']" :key="link">
              <a href="#" class="text-white/40 text-xs tracking-[0.2em] uppercase font-serif hover:text-white transition-colors duration-300">
                {{ link }}
              </a>
            </li>
          </ul>
        </div>

        <div class="col-span-12 md:col-span-4 reveal" style="transition-delay: 0.3s">
          <h4 class="text-white/60 text-[10px] tracking-[0.3em] uppercase font-serif mb-6">Newsletter</h4>
          <div class="flex">
            <input
              type="email"
              placeholder="Your email"
              class="bg-transparent border-b border-white/20 text-white text-xs tracking-[0.2em] font-serif py-3 px-0 flex-1 outline-none focus:border-hotel-light-green transition-colors duration-300"
            />
            <button class="text-white/40 hover:text-white transition-colors duration-300 ml-4">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 reveal" style="transition-delay: 0.4s">
        <p class="text-white/30 text-[10px] tracking-[0.2em] uppercase font-serif">
          &copy; 2024 Emily Hotel. All rights reserved.
        </p>
        <div class="flex gap-6">
          <a
            v-for="social in ['Instagram', 'Facebook', 'Twitter']"
            :key="social"
            href="#"
            class="text-white/30 text-[10px] tracking-[0.2em] uppercase font-serif hover:text-white transition-colors duration-300"
          >
            {{ social }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
