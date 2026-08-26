<template>
  <section class="relative min-h-[100dvh] pt-28 pb-12 px-4 md:px-8 flex flex-col justify-between overflow-hidden bg-transparent text-white">
    
    <!-- Background Cyber Grid & Glow Orbs -->
    <div class="absolute inset-0 genz-cyber-grid opacity-20 pointer-events-none"></div>
    <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#CCFF00]/10 rounded-full blur-[140px] pointer-events-none animate-pulse-rate-a"></div>

    <!-- Draggable Physics Stickers on Canvas (Safely enabled on sm+ screens) -->
    <div class="hidden sm:block pointer-events-auto">
      <GenzDraggableSticker 
        v-for="st in GENZ_STICKERS" 
        :key="st.id" 
        :sticker="st" 
      />
    </div>

    <div class="max-w-7xl mx-auto w-full relative z-20 my-auto">
      
      <!-- Top Cyber Tag -->
      <div class="inline-flex items-center gap-2 px-3 py-1 bg-[#12121A] border border-[#CCFF00]/40 rounded-full text-xs font-mono text-[#CCFF00] mb-6">
        <span class="w-2 h-2 rounded-full bg-[#CCFF00] animate-ping"></span>
        <span>// GEN-Z AFTER HOURS VAULT // 0% CORP TALK</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <!-- Left: Kinetic Typography & Action -->
        <div class="lg:col-span-7 space-y-6">
          <h1 class="font-display font-black text-5xl sm:text-7xl xl:text-8xl tracking-tighter uppercase leading-[0.85]">
            <GenzGlitchText text="WE RUN THE" className="text-white block" :autoCycle="true" />
            <GenzGlitchText text="NIGHT." className="text-[#CCFF00] block genz-neon-text-glow" :autoCycle="true" />
          </h1>

          <p class="font-mono text-sm md:text-base text-white/70 max-w-xl leading-relaxed">
            Not your dad's MBA club. We ship production code at 3 AM, run campus hackathons, produce live beats, and turn business education into an adrenaline sport.
          </p>

          <div class="flex flex-wrap items-center gap-4 pt-4 font-mono">
            <a
              href="https://forms.gle/managia-join-form"
              target="_blank"
              class="px-6 py-3.5 bg-[#CCFF00] text-[#07070A] font-black text-sm uppercase rounded-lg hover:bg-white transition-all shadow-[0_0_25px_rgba(204,255,0,0.5)] active:scale-95 flex items-center gap-2"
              @mouseenter="sound.playHover"
              @click="sound.playClick"
            >
              <span>CLAIM AFTER-HOURS PASS</span>
              <span>→</span>
            </a>

            <button
              @click="emit('openBeatpad')"
              class="px-5 py-3.5 bg-[#12121A] border border-white/20 hover:border-[#00F0FF] text-[#00F0FF] font-bold text-sm uppercase rounded-lg transition-colors active:scale-95 flex items-center gap-2"
              @mouseenter="sound.playHover"
            >
              <span>🎹 OPEN BEATPAD</span>
            </button>
          </div>
        </div>

        <!-- Right: Holographic 3D Tilt VIP Pass -->
        <div class="lg:col-span-5 flex justify-center">
          <div
            ref="cardRef"
            class="w-full max-w-md bg-[#0E0E14] border-2 border-[#CCFF00]/40 rounded-2xl p-6 relative genz-holo-foil shadow-[0_0_40px_rgba(0,240,255,0.15)] font-mono transition-transform duration-200 cursor-pointer"
            @mouseenter="sound.playHover"
            @click="sound.playClick"
          >
            <!-- Header of Badge -->
            <div class="flex justify-between items-start pb-4 border-b border-white/10">
              <div>
                <div class="text-[10px] text-white/50 tracking-widest uppercase">MEMBERSHIP PASS</div>
                <div class="text-lg font-black text-[#CCFF00]">MANAGIA // VIP_ACCESS</div>
              </div>
              <div class="w-10 h-10 rounded-full bg-[#1A1A24] border border-[#CCFF00]/50 flex items-center justify-center text-xs font-black text-[#00F0FF]">
                MBA
              </div>
            </div>

            <!-- Dithered Shader Image of Campus/Team -->
            <div class="my-4 rounded-xl overflow-hidden border border-white/10">
              <GenzAsciiDither
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop"
                alt="Managia Chaos Lab"
                mode="dither"
                aspect="video"
              />
            </div>

            <!-- Barcode & Telemetry -->
            <div class="flex justify-between items-end pt-2 text-[10px] text-white/60">
              <div class="space-y-1">
                <div>AUTHENTICATED: 2026_GEN_Z</div>
                <div>ENCRYPTION: 256_BIT_CHAOS</div>
              </div>
              <div class="font-mono text-right text-xs tracking-widest text-[#00F0FF]">
                |||| | ||||| ||| ||||
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>

    <!-- Bottom Running Cyber Ticker Tape -->
    <div class="w-full border-t border-b border-[#CCFF00]/20 bg-[#0E0E14]/80 py-3 overflow-hidden font-mono text-xs uppercase tracking-widest text-[#CCFF00] relative z-20">
      <div class="flex whitespace-nowrap animate-marquee">
        <span v-for="(item, i) in [...GENZ_HERO_TICKER, ...GENZ_HERO_TICKER]" :key="i" class="mx-6 flex items-center gap-2">
          <span>{{ item }}</span>
          <span class="text-[#00F0FF]">✦</span>
        </span>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import GenzGlitchText from './GenzGlitchText.vue'
import GenzAsciiDither from './GenzAsciiDither.vue'
import GenzDraggableSticker from './GenzDraggableSticker.vue'
import { GENZ_STICKERS, GENZ_HERO_TICKER } from '~~/genz/constants/genzContent'
import { useTiltPhysics } from '~~/genz/composables/useTiltPhysics'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const emit = defineEmits<{
  (e: 'openBeatpad'): void
}>()

const cardRef = ref<HTMLDivElement | null>(null)
const sound = useSoundEngine()
const { attachTilt } = useTiltPhysics()
let cleanupTilt: (() => void) | null = null

onMounted(() => {
  if (cardRef.value) {
    cleanupTilt = attachTilt(cardRef.value, 18)
  }
})

onUnmounted(() => {
  if (cleanupTilt) cleanupTilt()
})
</script>
