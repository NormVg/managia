<template>
  <section class="py-24 px-4 md:px-8 bg-[#0B0B10] text-white relative font-mono overflow-hidden">
    <div class="max-w-7xl mx-auto relative z-10">
      
      <!-- Section Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[#00F0FF]/20 pb-8">
        <div>
          <div class="text-xs text-[#CCFF00] tracking-widest uppercase mb-2">// RADAR & HYPE CALENDAR</div>
          <h2 class="font-display font-black text-4xl md:text-6xl uppercase tracking-tight">
            CAMPUS <span class="text-[#00F0FF] genz-cyan-text-glow">EVENT VAULT</span>
          </h2>
        </div>

        <!-- Filter Tags -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in ['ALL', 'HACKATHON', 'CONFERENCE', 'CULTURAL', 'GAMES']"
            :key="cat"
            @click="activeCategory = cat; sound.playClick()"
            class="px-3 py-1.5 rounded text-xs font-bold transition-all duration-200"
            :class="activeCategory === cat ? 'bg-[#00F0FF] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]' : 'bg-[#161622] text-white/70 hover:bg-[#202030] hover:text-white'"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Events Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="ev in filteredEvents"
          :key="ev.id"
          class="bg-[#12121A] border border-white/10 hover:border-[#00F0FF] rounded-xl p-5 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)]"
          @mouseenter="sound.playHover"
        >
          <div>
            <!-- Top Tag & Date -->
            <div class="flex items-center justify-between text-xs mb-3">
              <span class="px-2 py-0.5 rounded bg-[#1A1A28] border border-white/10 text-[#CCFF00] font-bold text-[10px] uppercase">
                {{ ev.category }}
              </span>
              <span class="text-white/50 text-[11px]">{{ ev.date }}</span>
            </div>

            <!-- Dither Image -->
            <div class="mb-4 rounded-lg overflow-hidden border border-white/10">
              <GenzAsciiDither
                :src="ev.image"
                :alt="ev.title"
                mode="dither"
                aspect="video"
              />
            </div>

            <h3 class="text-xl font-display font-black text-white group-hover:text-[#00F0FF] transition-colors uppercase mb-2">
              {{ ev.title }}
            </h3>
            <p class="text-xs text-white/70 line-clamp-2 leading-relaxed mb-4">
              {{ ev.description }}
            </p>
          </div>

          <!-- Bottom: Location & RSVP -->
          <div class="pt-3 border-t border-white/10 flex items-center justify-between">
            <span class="text-[11px] text-white/40">📍 {{ ev.location }}</span>
            <button
              @click="handleRsvp(ev.title)"
              class="px-3 py-1.5 rounded bg-[#CCFF00] text-black text-xs font-black uppercase hover:bg-white transition-colors active:scale-95 flex items-center gap-1"
            >
              <span>RSVP</span>
              <span>⚡</span>
            </button>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { EVENTS } from '~/constants/data'
import GenzAsciiDither from './GenzAsciiDither.vue'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const emit = defineEmits<{
  (e: 'rsvpSuccess', title: string): void
}>()

const sound = useSoundEngine()
const activeCategory = ref('ALL')

const filteredEvents = computed(() => {
  if (activeCategory.value === 'ALL') return EVENTS
  return EVENTS.filter((e) => e.category.toUpperCase() === activeCategory.value)
})

const handleRsvp = (title: string) => {
  sound.playConfetti()
  emit('rsvpSuccess', title)
}
</script>
