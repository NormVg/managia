<template>
  <section class="py-24 px-4 md:px-8 bg-transparent text-white relative font-mono overflow-hidden">
    
    <!-- Background Decor -->
    <div class="absolute inset-0 genz-cyber-grid opacity-10 pointer-events-none"></div>

    <div class="max-w-7xl mx-auto relative z-10">
      
      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[#CCFF00]/20 pb-8">
        <div>
          <div class="text-xs text-[#00F0FF] tracking-widest uppercase mb-2">// CORE OPERATING VERTICALS</div>
          <h2 class="font-display font-black text-4xl md:text-6xl uppercase tracking-tight">
            WHAT WE <span class="text-[#CCFF00] genz-neon-text-glow">BUILD & RUN</span>
          </h2>
        </div>
        <div class="text-xs text-white/50 max-w-sm">
          Four distinct pillars, zero corporate fluff. We turn ambition into high-octane executions across tech, culture, and gaming.
        </div>
      </div>

      <!-- Verticals 2x2 Arcade Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          v-for="(vert, idx) in WORK_VERTICALS"
          :key="vert.title"
          class="bg-[#0E0E14] border border-white/10 hover:border-[#CCFF00] rounded-2xl p-6 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(204,255,0,0.15)] flex flex-col justify-between"
          @mouseenter="sound.playHover"
        >
          <div>
            <!-- Top Card Header -->
            <div class="flex items-center justify-between mb-4">
              <span class="px-2.5 py-1 bg-[#1A1A24] border border-[#CCFF00]/30 rounded text-[11px] text-[#CCFF00] font-bold">
                VERTICAL_0{{ idx + 1 }}
              </span>
              <span class="text-xs text-white/40 uppercase tracking-wider">{{ vert.icon }}</span>
            </div>

            <!-- Dither Shader Preview of Image -->
            <div class="mb-6 rounded-xl overflow-hidden border border-white/10">
              <GenzAsciiDither
                :src="vert.image"
                :alt="vert.title"
                :mode="idx % 2 === 0 ? 'dither' : 'ascii'"
                aspect="video"
              />
            </div>

            <!-- Title & Body -->
            <h3 class="text-2xl font-display font-black text-white group-hover:text-[#CCFF00] transition-colors uppercase mb-3">
              {{ vert.title }}
            </h3>
            <p class="text-xs text-white/70 leading-relaxed">
              {{ vert.description }}
            </p>
          </div>

          <!-- Bottom Action -->
          <div class="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
            <span class="text-[#00F0FF] font-bold flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping"></span>
              ACTIVE_SECTOR
            </span>
            <NuxtLink
              to="/work"
              class="text-white/60 hover:text-white flex items-center gap-1 font-bold transition-colors"
            >
              <span>INSPECT</span>
              <span>→</span>
            </NuxtLink>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { WORK_VERTICALS } from '~/constants/data'
import GenzAsciiDither from './GenzAsciiDither.vue'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const sound = useSoundEngine()
</script>
