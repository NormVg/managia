<template>
  <section class="py-24 px-4 md:px-8 bg-transparent text-white relative font-mono overflow-hidden">
    <div class="max-w-7xl mx-auto relative z-10">
      
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[#CCFF00]/20 pb-8">
        <div>
          <div class="text-xs text-[#00F0FF] tracking-widest uppercase mb-2">// CORE OPERATING SYNDICATE</div>
          <h2 class="font-display font-black text-4xl md:text-6xl uppercase tracking-tight">
            THE <span class="text-[#CCFF00] genz-neon-text-glow">ROSTER</span>
          </h2>
        </div>
        <div class="text-xs text-white/50 max-w-sm">
          No corporate executives. Just obsessive builders, designers, and operators who make high-stakes projects happen.
        </div>
      </div>

      <!-- Trading Card Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(member, idx) in TEAM_MEMBERS"
          :key="member.name"
          class="bg-[#0E0E14] border-2 border-white/10 hover:border-[#CCFF00] rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 group genz-holo-foil hover:shadow-[0_0_35px_rgba(204,255,0,0.2)]"
          @mouseenter="sound.playHover"
        >
          <div>
            <!-- Card Top Bar -->
            <div class="flex items-center justify-between text-[11px] mb-3 text-white/50">
              <span class="text-[#CCFF00] font-bold">LVL_99 // {{ member.role }}</span>
              <span>CARD_0{{ idx + 1 }}</span>
            </div>

            <!-- Dither Shader Portrait -->
            <div class="mb-4 rounded-xl overflow-hidden border border-white/10">
              <GenzAsciiDither
                :src="member.image"
                :alt="member.name"
                mode="ascii"
                aspect="portrait"
              />
            </div>

            <!-- Member Name & Bio -->
            <h3 class="text-xl font-display font-black text-white group-hover:text-[#CCFF00] transition-colors uppercase mb-1">
              {{ member.name }}
            </h3>
            <p class="text-xs text-white/70 leading-relaxed mb-4">
              {{ member.bio }}
            </p>
          </div>

          <!-- RPG Stats Telemetry -->
          <div class="pt-3 border-t border-white/10 space-y-1.5 text-[10px]">
            <div class="flex justify-between items-center text-white/60">
              <span>CHAOS_ENGINEERING</span>
              <span class="text-[#00F0FF] font-bold">98%</span>
            </div>
            <div class="w-full h-1 bg-[#1A1A24] rounded-full overflow-hidden">
              <div class="h-full bg-[#00F0FF] rounded-full" :style="{ width: `${85 + (idx * 3) % 15}%` }"></div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { TEAM_MEMBERS } from '~/constants/data'
import GenzAsciiDither from './GenzAsciiDither.vue'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const sound = useSoundEngine()
</script>
