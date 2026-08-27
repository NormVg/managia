<template>
  <div class="min-h-screen bg-[#07070A] text-white selection:bg-[#FF2A5F] selection:text-white relative overflow-x-hidden">
    
    <!-- Top Navigation Bar -->
    <div
      class="absolute top-6 left-6 z-50 flex items-center cursor-pointer group select-none hover:scale-105 transition-transform duration-300"
      @mouseenter="sound.playHover"
    >
      <img src="/logo.svg" alt="Managia Logo" class="h-12 w-auto" />
    </div>

    <!-- Right Side Actions -->
    <div class="absolute top-6 right-6 z-50 flex items-center gap-3">
      <!-- Manage Chaos Switcher (Returns to Clean Mode) -->
      <button
        @mouseenter="sound.playHover"
        @click="(e) => { sound.unmute(); sound.playGlassShatter(); setMode('clean', { x: e.clientX, y: e.clientY }) }"
        class="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full bg-[#12121A]/80 hover:bg-[#12121A] border border-white/10 text-xs font-semibold text-white/90 hover:text-white transition-all active:scale-95 uppercase tracking-wider"
      >
        MANAGE CHAOS
      </button>
    </div>

    <!-- Main Content Flow -->
    <main class="relative z-10">
      <!-- 1. 3D Poem Hero Room Landing Section -->
      <GenzPoemHero />
      
      <!-- Timeline Light Beam Connector 1 -->
      <div class="h-[80vh] w-full pointer-events-none flex flex-col items-center justify-center relative overflow-hidden">
        <!-- Dithered image container -->
        <div 
          class="absolute left-[8vw] flex items-center justify-center pointer-events-none"
          :style="{ opacity: spacer1ImageOpacity }"
        >

          <img 
            ref="spacer1ImageRef"
            src="/1-transparent.png" 
            alt="Dithered Reveal" 
            class="relative z-10 max-h-[55vh] max-w-[50vw] object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          />
        </div>
        
        <!-- The light beam -->
        <div 
          class="h-full w-[2px] z-10"
          style="background: linear-gradient(to bottom, transparent 0%, #E6E6FA 15%, #E6E6FA 85%, transparent 100%); box-shadow: 0 0 20px rgba(230, 230, 250, 0.6), 0 0 40px rgba(181, 126, 220, 0.4);"
        ></div>
      </div>

      <!-- 2. UFO Abduction Credits Interactive Section -->
      <GenzUfoHero />

      <!-- Timeline Light Beam Connector 2 -->
      <div id="connector-2" class="h-[80vh] w-full pointer-events-none flex flex-col items-center justify-center relative overflow-hidden">
        
        <!-- ASCII Canvas Container: v-if unmounts Three.js when off-screen (kills its RAF loop) -->
        <div 
          v-if="isAsciiMounted"
          class="absolute inset-0 flex items-center justify-center pointer-events-auto"
          :style="{ opacity: spacer2AsciiOpacity }"
        >
          <GenzAsciiText text="UNMANAGED" :asciiFontSize="8" :textFontSize="200" :planeBaseHeight="5.6" />
        </div>

        <div 
          class="h-full w-[2px] z-10 pointer-events-none"
          style="background: linear-gradient(to bottom, transparent 0%, #E6E6FA 15%, #E6E6FA 85%, transparent 100%); box-shadow: 0 0 20px rgba(230, 230, 250, 0.6), 0 0 40px rgba(181, 126, 220, 0.4);"
        ></div>
      </div>

      <!-- 3. Blood Quote Section -->
      <GenzBloodQuote />

      <!-- Timeline Light Beam Connector 3 -->
      <div id="connector-3" class="h-[80vh] w-full pointer-events-none flex flex-col items-center justify-center relative overflow-hidden">
        <!-- ASCII lion skull — left side, screen strips black, mask dissolves edges -->
        <div
          class="absolute left-[4vw] flex items-center justify-center pointer-events-none"
          :style="{ opacity: spacer3ImageOpacity }"
        >
          <img
            ref="spacer3ImageRef"
            src="/ascii-lion.png"
            alt="ASCII Lion"
            class="relative z-10 max-h-[65vh] max-w-[50vw] object-contain"
            style="
              mix-blend-mode: screen;
              -webkit-mask-image: radial-gradient(ellipse 60% 65% at 50% 45%, black 30%, rgba(0,0,0,0.6) 55%, transparent 80%);
              mask-image: radial-gradient(ellipse 60% 65% at 50% 45%, black 30%, rgba(0,0,0,0.6) 55%, transparent 80%);
            "
          />
        </div>

        <div 
          class="h-full w-[2px] z-10"
          style="background: linear-gradient(to bottom, transparent 0%, #E6E6FA 15%, #E6E6FA 85%, transparent 100%); box-shadow: 0 0 20px rgba(230, 230, 250, 0.6), 0 0 40px rgba(181, 126, 220, 0.4);"
        ></div>
      </div>

      <!-- 4. Team Members Section (GSAP Pinned Scroll) -->
      <GenzTeamMembers id="core-syndicate" />

      <!-- Timeline Light Beam Connector 4 -->
      <div class="h-[80vh] w-full pointer-events-none flex flex-col items-center justify-center relative overflow-hidden">
        <!-- ASCII lion skull — screen mode strips black, radial mask dissolves edges -->
        <div
          class="absolute right-[4vw] flex items-center justify-center pointer-events-none"
          :style="{ opacity: spacer4ImageOpacity }"
        >
          <img
            ref="spacer4ImageRef"
            src="/dithered2.png"
            alt="Dithered Statue"
            class="relative z-10 max-h-[65vh] max-w-[50vw] object-contain"
            style="
              mix-blend-mode: screen;
              -webkit-mask-image: radial-gradient(ellipse 60% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 80%);
              mask-image: radial-gradient(ellipse 60% 65% at 50% 50%, black 30%, rgba(0,0,0,0.6) 55%, transparent 80%);
            "
          />
        </div>

        <div 
          class="h-full w-[2px] z-10"
          style="background: linear-gradient(to bottom, transparent 0%, #E6E6FA 15%, #E6E6FA 85%, transparent 100%); box-shadow: 0 0 20px rgba(230, 230, 250, 0.6), 0 0 40px rgba(181, 126, 220, 0.4);"
        ></div>
      </div>

      <!-- 5. Events Section (Vue 3 Native Transitions Carousel) -->
      <GenzEvents id="events-archive" />
    </main>

    <!-- Gen-Z Cyber Footer removed for empty canvas -->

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
import { ref, computed, onMounted, onUnmounted } from 'vue'
import GenzPoemHero from './GenzPoemHero.vue'
import GenzUfoHero from './GenzUfoHero.vue'
import GenzBloodQuote from './GenzBloodQuote.vue'
import GenzTeamMembers from './GenzTeamMembers.vue'
import GenzEvents from './GenzEvents.vue'
import GenzSecretTerminal from './GenzSecretTerminal.vue'
import GenzAsciiText from './GenzAsciiText.vue'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'
import { useMode } from '~~/genz/composables/useMode'
import { useLenis } from '~~/genz/composables/useLenis'

const sound = useSoundEngine()
const { setMode } = useMode()
useLenis() // Smooth scroll — bridges Lenis to GSAP ScrollTrigger globally
const isTerminalOpen = ref(false)
const beatpadRef = ref<HTMLDivElement | null>(null)
const toastMessage = ref<string | null>(null)

// Removed Lissajous logic to replace with horizontal CHAOS animation

// Spacer 1 Reveal Animation Logic
const spacer1ImageRef = ref<HTMLImageElement | null>(null)
const spacer1ImageOpacity = ref(0)
const spacer1ImageRotation = ref(0)
const spacer3ImageRef = ref<HTMLImageElement | null>(null)
const spacer3ImageOpacity = ref(0)
const spacer4ImageRef = ref<HTMLImageElement | null>(null)
const spacer4ImageOpacity = ref(0)
const spacer2AsciiOpacity = ref(0)

// WebGL visibility gates — v-if unmounts Three.js/OGL when off-screen,
// completely halting their RAF loops and freeing GPU budget during scrolling.
const isAsciiMounted = ref(false)

// RAF-throttled scroll handler: getBoundingClientRect is expensive at 60fps.
// We gate it to one call per animation frame maximum.
let scrollRafId: number | null = null

const handleScroll = () => {
  if (scrollRafId !== null) return  // Already queued for this frame
  scrollRafId = requestAnimationFrame(() => {
    scrollRafId = null
    _doScrollCalc()
  })
}

const _doScrollCalc = () => {
  const windowCenterY = window.innerHeight / 2

  if (spacer1ImageRef.value) {
    const rect = spacer1ImageRef.value.getBoundingClientRect()
    const centerY = rect.top + rect.height / 2
    
    // Calculate distance from center of screen
    const distance = Math.abs(centerY - windowCenterY)
    const maxDistance = window.innerHeight * 0.6 // Starts fading when it's 60% away from center
    
    // Map distance to opacity (max 0.6)
    const factor = 1 - (distance / maxDistance)
    spacer1ImageOpacity.value = Math.max(0, Math.min(0.6, factor * 0.8))
    
    // Removed Lissajous spin logic
  }

  const spacer2Element = document.getElementById('connector-2')
  if (spacer2Element) {
    const rect2 = spacer2Element.getBoundingClientRect()
    const centerY2 = rect2.top + rect2.height / 2
    
    const distance2 = Math.abs(centerY2 - windowCenterY)
    const maxDistance2 = window.innerHeight * 0.6
    
    const factor2 = 1 - (distance2 / maxDistance2)
    spacer2AsciiOpacity.value = Math.max(0, Math.min(1.0, factor2 * 1.5))
  }

  // Spacer 3 — ascii lion skull (left side, after BloodQuote)
  if (spacer3ImageRef.value) {
    const rect3 = spacer3ImageRef.value.getBoundingClientRect()
    const centerY3 = rect3.top + rect3.height / 2
    const distance3 = Math.abs(centerY3 - windowCenterY)
    const maxDistance3 = window.innerHeight * 0.6
    const factor3 = 1 - (distance3 / maxDistance3)
    spacer3ImageOpacity.value = Math.max(0, Math.min(0.7, factor3 * 0.9))
  }

  // Spacer 4 — dithered statue (right side, after TeamMembers)
  if (spacer4ImageRef.value) {
    const rect4 = spacer4ImageRef.value.getBoundingClientRect()
    const centerY4 = rect4.top + rect4.height / 2
    const distance4 = Math.abs(centerY4 - windowCenterY)
    const maxDistance4 = window.innerHeight * 0.6
    const factor4 = 1 - (distance4 / maxDistance4)
    spacer4ImageOpacity.value = Math.max(0, Math.min(0.65, factor4 * 0.85))
  }
}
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
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    // IntersectionObserver: mount WebGL components only when near viewport
    // rootMargin '200%' = start mounting when element is within 2 screen heights
    const webglObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const id = (entry.target as HTMLElement).id
          const isNear = entry.isIntersecting
          if (id === 'connector-2') isAsciiMounted.value = isNear
          if (id === 'connector-3') isEyeMounted.value = isNear
        })
      },
      { rootMargin: '200% 0px', threshold: 0 }
    )

    const c2 = document.getElementById('connector-2')
    if (c2) webglObserver.observe(c2)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleGlobalKey)
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>
