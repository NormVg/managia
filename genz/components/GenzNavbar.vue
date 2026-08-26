<template>
  <header class="fixed top-0 left-0 w-full z-50 h-[72px] bg-[#07070A]/90 backdrop-blur-md border-b border-[#CCFF00]/20 flex items-center px-4 md:px-8">
    <div class="max-w-7xl mx-auto w-full flex items-center justify-between gap-4 font-mono">
      
      <!-- Left: Logo & Live Status -->
      <div class="flex items-center gap-4">
        <div class="flex items-center gap-2 cursor-pointer group" @mouseenter="sound.playHover">
          <span class="w-3 h-3 bg-[#CCFF00] rounded-sm shadow-[0_0_12px_#CCFF00] animate-pulse"></span>
          <span class="text-sm font-black text-white tracking-widest uppercase">MANAGIA//NIGHT</span>
        </div>

        <div class="hidden md:flex items-center gap-2 px-2.5 py-1 rounded bg-[#12121A] border border-white/10 text-[11px] text-[#00F0FF]">
          <span class="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-ping"></span>
          <span>CAMPUS_TIME: {{ currentTime }}</span>
        </div>
      </div>

      <!-- Right: Action Buttons (Audio, Terminal, Reality Toggle) -->
      <div class="flex items-center gap-2 md:gap-3">
        
        <!-- Audio Mute/Unmute Toggle -->
        <button
          @click="toggleAudio"
          class="p-2 md:px-3 md:py-1.5 rounded bg-[#12121A] border border-white/10 hover:border-[#CCFF00] text-xs text-white/80 hover:text-[#CCFF00] flex items-center gap-1.5 transition-colors"
          :title="sound.isMuted.value ? 'Unmute Procedural Audio' : 'Mute Audio'"
        >
          <span v-if="sound.isMuted.value">🔇</span>
          <span v-else class="flex items-center gap-0.5">
            <span class="w-0.5 h-3 bg-[#CCFF00] animate-[pulse_0.4s_ease-in-out_infinite]"></span>
            <span class="w-0.5 h-4 bg-[#CCFF00] animate-[pulse_0.6s_ease-in-out_infinite]"></span>
            <span class="w-0.5 h-2 bg-[#CCFF00] animate-[pulse_0.3s_ease-in-out_infinite]"></span>
          </span>
          <span class="hidden sm:inline text-[11px] font-bold">{{ sound.isMuted.value ? 'AUDIO: OFF' : 'AUDIO: ON' }}</span>
        </button>

        <!-- Secret Terminal Toggle Button -->
        <button
          @click="emit('openTerminal')"
          class="px-2.5 py-1.5 rounded bg-[#12121A] border border-white/10 hover:border-[#00F0FF] text-[11px] font-bold text-white/80 hover:text-[#00F0FF] flex items-center gap-1 transition-colors"
          @mouseenter="sound.playHover"
        >
          <span>[~ CLI]</span>
        </button>

        <!-- Mode Morph Switcher -->
        <button
          @click="handleModeSwitch"
          class="px-2.5 sm:px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black border border-white/20 text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300 active:scale-95 whitespace-nowrap"
        >
          <span class="hidden sm:inline">CLASSROOM MODE</span>
          <span class="sm:hidden">CLASSROOM</span>
        </button>

      </div>

    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useMode } from '~~/genz/composables/useMode'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const emit = defineEmits<{
  (e: 'openTerminal'): void
}>()

const { toggleMode } = useMode()
const sound = useSoundEngine()
const currentTime = ref('00:00:00')
let timer: number | null = null

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('en-US', { hour12: false })
}

const toggleAudio = () => {
  sound.playClick()
  sound.toggleMute()
}

const handleModeSwitch = (e: MouseEvent) => {
  sound.playWarp()
  const origin = { x: e.clientX, y: e.clientY }
  toggleMode(origin)
}

onMounted(() => {
  updateTime()
  timer = window.setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>
