<template>
  <footer class="bg-[#050508] border-t border-[#CCFF00]/20 text-white font-mono text-xs">
    
    <!-- Top Running Cyber Strip -->
    <div class="py-4 border-b border-white/10 overflow-hidden text-[11px] text-[#CCFF00] uppercase tracking-widest bg-[#09090D]">
      <div class="flex whitespace-nowrap animate-marquee">
        <span v-for="i in 8" :key="i" class="mx-6 flex items-center gap-3">
          <span>MANAGIA AFTER HOURS</span>
          <span class="text-[#00F0FF]">●</span>
          <span>EST. 2026</span>
          <span class="text-[#FF007F]">✦</span>
          <span>ALL NIGHT LONG</span>
          <span class="text-[#CCFF00]">⚡</span>
        </span>
      </div>
    </div>

    <!-- Main Footer Grid -->
    <div class="max-w-7xl mx-auto px-4 md:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
      
      <!-- Brand & Copy -->
      <div class="flex items-center gap-3">
        <span class="w-3 h-3 bg-[#CCFF00] rounded-sm"></span>
        <span class="font-display font-black text-sm tracking-wider uppercase text-white">MANAGIA</span>
        <span class="text-white/40">© 2026 ALL RIGHTS RESERVED.</span>
      </div>

      <!-- Quick Switch to Classroom Mode -->
      <button
        @click="handleReturnToClassroom"
        class="px-4 py-2 rounded-full bg-[#12121A] border border-white/20 hover:border-[#CCFF00] text-xs font-bold text-white hover:text-[#CCFF00] transition-colors uppercase tracking-wider"
      >
        <span>RETURN TO CLASSROOM MODE</span>
      </button>

    </div>
  </footer>
</template>

<script setup lang="ts">
import { useMode } from '~~/genz/composables/useMode'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const { toggleMode } = useMode()
const sound = useSoundEngine()

const handleReturnToClassroom = (e: MouseEvent) => {
  sound.playWarp()
  toggleMode({ x: e.clientX, y: e.clientY })
}
</script>
