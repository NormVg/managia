<template>
  <div class="min-h-screen bg-[#07070A] text-white selection:bg-[#CCFF00] selection:text-black relative overflow-x-hidden">
    
    <!-- Real-time 21st.dev Phyrs ASCII / Dither Canvas2D Background Shader -->
    <GenzPhyrsAsciiBackground />

    <!-- Gen-Z Sticky HUD Navbar -->
    <GenzNavbar @openTerminal="isTerminalOpen = true" />

    <!-- Main Content Flow -->
    <main class="relative z-10">
      <!-- 1. 3D Poem Hero Room Landing Section -->
      <GenzPoemHero />
      
      <GenzVerticals />
      <GenzEventsVault @rsvpSuccess="handleRsvpToast" />
      <div ref="beatpadRef">
        <GenzBeatpad />
      </div>
      <GenzTeamRoster />
      <GenzWallOfChaos />
      <GenzJoinCta />
    </main>

    <!-- Gen-Z Cyber Footer -->
    <GenzFooter />

    <!-- Secret CLI Terminal Modal -->
    <GenzSecretTerminal
      :isOpen="isTerminalOpen"
      @close="isTerminalOpen = false"
      @triggerParty="triggerPartyConfetti"
    />

    <!-- RSVP / Party Floating Notification Toast -->
    <div
      v-if="toastMessage"
      class="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl bg-[#0E0E14] border-2 border-[#CCFF00] text-xs font-mono text-white shadow-[0_0_30px_#CCFF00] animate-bounce flex items-center gap-2"
    >
      <span class="text-base">🎉</span>
      <span>{{ toastMessage }}</span>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import GenzPhyrsAsciiBackground from './GenzPhyrsAsciiBackground.vue'
import GenzNavbar from './GenzNavbar.vue'
import GenzPoemHero from './GenzPoemHero.vue'
import GenzVerticals from './GenzVerticals.vue'
import GenzEventsVault from './GenzEventsVault.vue'
import GenzBeatpad from './GenzBeatpad.vue'
import GenzTeamRoster from './GenzTeamRoster.vue'
import GenzWallOfChaos from './GenzWallOfChaos.vue'
import GenzJoinCta from './GenzJoinCta.vue'
import GenzFooter from './GenzFooter.vue'
import GenzSecretTerminal from './GenzSecretTerminal.vue'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const sound = useSoundEngine()
const isTerminalOpen = ref(false)
const beatpadRef = ref<HTMLDivElement | null>(null)
const toastMessage = ref<string | null>(null)

const scrollToBeatpad = () => {
  if (beatpadRef.value) {
    beatpadRef.value.scrollIntoView({ behavior: 'smooth' })
    sound.playClick()
  }
}

const handleRsvpToast = (eventTitle: string) => {
  toastMessage.value = `PASS RESERVED: ${eventTitle}! SEE YOU AFTER HOURS.`
  setTimeout(() => {
    toastMessage.value = null
  }, 4000)
}

const triggerPartyConfetti = () => {
  toastMessage.value = '🎉 FULL CAMPUS PARTY MODE ACTIVATED!'
  setTimeout(() => {
    toastMessage.value = null
  }, 4000)
}

// Global keyboard shortcut to open CLI terminal with ~ or `
const handleGlobalKey = (e: KeyboardEvent) => {
  if (e.key === '`' || e.key === '~') {
    e.preventDefault()
    isTerminalOpen.value = !isTerminalOpen.value
    sound.playClick()
  }
}

onMounted(() => {
  sound.initSound()
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleGlobalKey)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleGlobalKey)
  }
})
</script>
