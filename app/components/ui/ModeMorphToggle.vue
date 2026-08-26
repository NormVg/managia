<template>
  <button
    @click="handleClick"
    @mouseenter="sound.playHover"
    class="fixed bottom-6 right-6 z-[90] px-5 py-3 rounded-full bg-[#1A1A1A] text-[#FAFAF7] border-2 border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3 font-sans text-xs font-bold cursor-pointer group"
    :title="mode === 'clean' ? 'Switch to Peak Gen-Z Chaos Mode' : 'Switch to Clean Classroom Mode'"
  >
    <!-- Live Mode Indicator Dot -->
    <span class="relative flex h-3 w-3">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" :class="mode === 'clean' ? 'bg-[#CCFF00]' : 'bg-[#8B5E3C]'"></span>
      <span class="relative inline-flex rounded-full h-3 w-3" :class="mode === 'clean' ? 'bg-[#CCFF00]' : 'bg-[#8B5E3C]'"></span>
    </span>

    <span class="tracking-wide">
      {{ mode === 'clean' ? '🔥 ENTER AFTER HOURS' : '⚡ CLASSROOM MODE' }}
    </span>

    <span class="text-[10px] px-2 py-0.5 rounded bg-white/10 font-mono text-[#CCFF00]">
      {{ mode === 'clean' ? 'GEN-Z' : 'MBA' }}
    </span>
  </button>
</template>

<script setup lang="ts">
import { useMode } from '~~/genz/composables/useMode'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const { mode, toggleMode } = useMode()
const sound = useSoundEngine()

const handleClick = (e: MouseEvent) => {
  sound.playWarp()
  const origin = { x: e.clientX, y: e.clientY }
  toggleMode(origin)
}
</script>
