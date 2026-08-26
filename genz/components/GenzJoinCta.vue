<template>
  <section class="py-24 px-4 md:px-8 bg-transparent text-white relative font-mono overflow-hidden">
    
    <!-- Giant Background Ambient Glow -->
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div class="w-[600px] h-[600px] bg-[#CCFF00]/10 rounded-full blur-[180px] animate-pulse-rate-a"></div>
    </div>

    <div class="max-w-4xl mx-auto relative z-10 text-center space-y-8">
      
      <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#12121A] border border-[#CCFF00]/40 rounded-full text-xs text-[#CCFF00]">
        <span>⚡ APPLICATION WINDOW: OPEN</span>
      </div>

      <h2 class="font-display font-black text-5xl sm:text-7xl uppercase tracking-tighter leading-none">
        STOP STUDYING.<br />
        <span class="text-[#CCFF00] genz-neon-text-glow">START BUILDING.</span>
      </h2>

      <p class="text-sm md:text-base text-white/70 max-w-xl mx-auto leading-relaxed">
        Join the collective. Work on live projects, lead verticals, organize campus festivals, and leave business school with an unfair advantage.
      </p>

      <div class="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a
          href="https://forms.gle/managia-join-form"
          target="_blank"
          class="w-full sm:w-auto px-8 py-4 bg-[#CCFF00] text-black font-black text-sm uppercase rounded-xl hover:bg-white transition-all shadow-[0_0_30px_rgba(204,255,0,0.5)] active:scale-95 flex items-center justify-center gap-2"
          @mouseenter="sound.playHover"
          @click="sound.playClick"
        >
          <span>APPLY TO THE COLLECTIVE</span>
          <span>⚡</span>
        </a>

        <NuxtLink
          to="/contact"
          class="w-full sm:w-auto px-6 py-4 bg-[#12121A] border border-white/20 hover:border-[#00F0FF] text-white font-bold text-sm uppercase rounded-xl transition-colors active:scale-95"
          @mouseenter="sound.playHover"
        >
          <span>DIRECT INQUIRIES →</span>
        </NuxtLink>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const sound = useSoundEngine()
</script>
