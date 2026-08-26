<script setup lang="ts">
/**
 * App Root — Managia Dual-Experience Platform
 * Supports Classroom Mode (Professional MBA) and After Hours Mode (Peak Gen-Z Chaos).
 */
import { onMounted } from 'vue'
import { useMode } from '~~/genz/composables/useMode'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'
import GenzApp from '~~/genz/components/GenzApp.vue'
import GenzModeMorphOverlay from '~~/genz/components/GenzModeMorphOverlay.vue'
import SiteNavbar from '~/components/ui/SiteNavbar.vue'
import SiteFooter from '~/components/ui/SiteFooter.vue'
import AsciiArt from '~/components/ui/AsciiArt.vue'

const { mode, isTransitioning, initMode } = useMode()
const { initSound } = useSoundEngine()

onMounted(() => {
  initMode()
  initSound()
})
</script>

<template>
  <div class="relative min-h-screen bg-[#030407] overflow-x-hidden max-w-[100vw]">
    
    <!-- Dimensional Glass Shatter Transition Overlay -->
    <GenzModeMorphOverlay />

    <!-- 1. AFTER HOURS MODE (Peak Gen-Z Chaos) -->
    <div v-if="mode === 'chaos'">
      <GenzApp />
    </div>

    <!-- 2. CLASSROOM MODE (Professional MBA) - Smooth Fade Out into Darkness -->
    <div 
      v-else 
      class="min-h-screen bg-root text-text-primary selection:bg-surface-dark selection:text-root transition-all duration-1000 ease-out overflow-x-hidden max-w-[100vw] relative"
      :class="isTransitioning ? 'opacity-0 scale-[0.98] blur-[1px]' : 'opacity-100 scale-100 blur-0'"
    >
      <SiteNavbar />
      
      <!-- Background ASCII Art Decorations (Safely clipped, zero horizontal overflow) -->
      <div class="fixed top-20 left-0 -translate-x-12 opacity-60 pointer-events-none z-0 hidden lg:block mix-blend-multiply overflow-hidden select-none">
        <AsciiArt src="/ascii-rose.svg?v=2" :width="120" :fontSize="6" />
      </div>
      
      <div class="fixed bottom-20 right-0 translate-x-12 opacity-60 pointer-events-none z-0 hidden lg:block mix-blend-multiply overflow-hidden select-none">
        <AsciiArt src="/ascii-rose.svg?v=2" :width="120" :fontSize="6" />
      </div>

      <!-- Main Content -->
      <div class="relative z-10 overflow-x-hidden max-w-[100vw]">
        <NuxtPage />
      </div>
      
      <SiteFooter />
    </div>

  </div>
</template>
