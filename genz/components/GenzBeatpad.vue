<template>
  <section class="py-20 px-4 md:px-8 bg-transparent text-white relative font-mono overflow-hidden border-t border-b border-[#FF007F]/20">
    <div class="max-w-5xl mx-auto relative z-10">
      
      <!-- Beatpad Container -->
      <div class="bg-[#0E0E14] border-2 border-[#FF007F]/40 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(255,0,127,0.15)]">
        
        <!-- Header & Visualizer Spectrum -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <div class="text-[10px] text-[#CCFF00] tracking-widest uppercase">// SYNTHESIS MATRIX // WEB AUDIO API</div>
            <h2 class="text-2xl md:text-3xl font-display font-black uppercase text-white">
              CAMPUS <span class="text-[#FF007F] genz-magenta-text-glow">BEATPAD & SYNTH</span>
            </h2>
          </div>

          <!-- Animated Audio Spectrum Visualizer Bars -->
          <div class="flex items-end gap-1.5 h-8 px-4 py-1.5 bg-[#14141E] rounded-lg border border-white/10">
            <span 
              v-for="bar in 12" 
              :key="bar" 
              class="w-1.5 bg-[#FF007F] rounded-full transition-all duration-75"
              :style="{
                height: `${Math.max(4, isPlaying ? Math.random() * 28 : (bar % 3 + 1) * 6)}px`,
                backgroundColor: bar % 2 === 0 ? '#CCFF00' : '#00F0FF'
              }"
            ></span>
          </div>
        </div>

        <p class="text-xs text-white/60 mb-6">
          Press keys <kbd class="px-1.5 py-0.5 bg-[#1E1E2C] rounded border border-white/20 text-[#CCFF00]">1-8</kbd> or <kbd class="px-1.5 py-0.5 bg-[#1E1E2C] rounded border border-white/20 text-[#00F0FF]">Q,W,E,R,A,S,D,F</kbd> or click below to produce live synthesizer beats:
        </p>

        <!-- 8-Pad Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button
            v-for="(pad, idx) in GENZ_BEATPAD_PADS"
            :key="pad.key"
            @click="triggerPad(idx)"
            @touchstart.prevent="triggerPad(idx)"
            class="h-24 md:h-28 rounded-xl bg-[#14141E] border-2 border-white/10 hover:border-[#CCFF00] flex flex-col items-center justify-center gap-1.5 transition-all duration-150 active:scale-90 group relative overflow-hidden"
            :class="activePad === idx ? '!bg-white/20 !border-[#CCFF00] shadow-[0_0_20px_#CCFF00]' : ''"
          >
            <!-- Background Glow -->
            <div 
              class="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
              :style="{ backgroundColor: pad.color }"
            ></div>

            <span class="text-lg md:text-xl font-black font-display text-white group-hover:scale-110 transition-transform">
              {{ pad.char }}
            </span>
            <span class="text-[10px] font-bold tracking-wider uppercase text-white/60 group-hover:text-[#CCFF00]">
              {{ pad.label }}
            </span>
            <span class="text-[9px] text-white/30 font-mono">PAD_0{{ idx + 1 }}</span>
          </button>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { GENZ_BEATPAD_PADS } from '~~/genz/constants/genzContent'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const sound = useSoundEngine()
const activePad = ref<number | null>(null)
const isPlaying = ref(false)

const triggerPad = (index: number) => {
  activePad.value = index
  isPlaying.value = true
  sound.playPad(index)

  setTimeout(() => {
    if (activePad.value === index) {
      activePad.value = null
      isPlaying.value = false
    }
  }, 200)
}

const handleKeyDown = (e: KeyboardEvent) => {
  // Check Q W E R A S D F or 1 2 3 4 5 6 7 8
  const keyMap: Record<string, number> = {
    '1': 0, 'q': 0, 'Q': 0,
    '2': 1, 'w': 1, 'W': 1,
    '3': 2, 'e': 2, 'E': 2,
    '4': 3, 'r': 3, 'R': 3,
    '5': 4, 'a': 4, 'A': 4,
    '6': 5, 's': 5, 'S': 5,
    '7': 6, 'd': 6, 'D': 6,
    '8': 7, 'f': 7, 'F': 7,
  }

  if (e.key in keyMap) {
    triggerPad(keyMap[e.key])
  }
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleKeyDown)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleKeyDown)
  }
})
</script>
