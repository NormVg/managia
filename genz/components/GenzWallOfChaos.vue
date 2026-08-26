<template>
  <section class="py-24 px-4 md:px-8 bg-[#0B0B10] text-white relative font-mono overflow-hidden">
    <div class="max-w-7xl mx-auto relative z-10">
      
      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#FF007F]/20 pb-8">
        <div>
          <div class="text-xs text-[#CCFF00] tracking-widest uppercase mb-2">// UNCENSORED MEMORIES</div>
          <h2 class="font-display font-black text-4xl md:text-6xl uppercase tracking-tight">
            WALL OF <span class="text-[#FF007F] genz-magenta-text-glow">CHAOS</span>
          </h2>
        </div>
        <div class="text-xs text-white/50 max-w-sm">
          Snapshots from hackathons, afterparties, game nights, and sprint sessions. Hover over any frame to reveal the full-color capture.
        </div>
      </div>

      <!-- Photo Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div
          v-for="(img, idx) in GALLERY_IMAGES.slice(0, 8)"
          :key="img.id"
          class="rounded-xl overflow-hidden border border-white/10 hover:border-[#CCFF00] transition-all duration-300 group hover:shadow-[0_0_25px_rgba(204,255,0,0.2)]"
          @mouseenter="sound.playHover"
        >
          <GenzAsciiDither
            :src="img.src"
            :alt="img.alt"
            :mode="idx % 3 === 0 ? 'ascii' : 'dither'"
            aspect="square"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { GALLERY_IMAGES } from '~/constants/data'
import GenzAsciiDither from './GenzAsciiDither.vue'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const sound = useSoundEngine()
</script>
