<script setup lang="ts">
import { useScrollReveal } from '~/composables/useScrollReveal'
import { useParallax } from '~/composables/useParallax'
import { NAV_LINKS } from '~/constants/data'
import { useMode } from '~~/genz/composables/useMode'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'
import BaseButton from '~/components/ui/BaseButton.vue'

const { toggleMode } = useMode()
const sound = useSoundEngine()

const handleModeSwitch = (e: MouseEvent) => {
  toggleMode({ x: e.clientX, y: e.clientY })
}

useScrollReveal('.hero-reveal')
useParallax('.parallax-hero-img', 0.15)
</script>

<template>
  <section class="relative min-h-[100dvh] bg-root pt-6 md:pt-10 pb-6 px-4 md:px-8 flex flex-col items-center overflow-hidden">
    
    <!-- Top Utility & Mode Switcher Bar -->
    <div class="w-full max-w-[1800px] mx-auto flex items-center justify-between mb-4 md:mb-6 px-2 hero-reveal">
      <div class="flex items-center gap-2">
        <span class="w-2.5 h-2.5 rounded-full bg-surface-dark"></span>
        <span class="font-mono text-xs text-surface-dark font-bold tracking-wider uppercase">MANAGIA // MBA COLLECTIVE</span>
      </div>

      <!-- Top Unleash Chaos Button (Clean, No Emojis, No Green Lights) -->
      <button
        @click="handleModeSwitch"
        @mouseenter="sound.playHover"
        class="inline-flex items-center px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-surface-dark text-root hover:bg-black border border-surface-dark/20 shadow-md hover:scale-105 active:scale-95 transition-all duration-300 font-sans text-[11px] sm:text-xs font-bold tracking-wider uppercase cursor-pointer whitespace-nowrap shrink-0"
      >
        UNLEASH CHAOS
      </button>
    </div>

    <!-- Massive Text (Left-aligned, edge-to-edge) -->
    <div class="w-full max-w-[1800px] mx-auto flex justify-start hero-reveal">
      <h1 class="font-display font-bold leading-[0.8] tracking-tighter text-surface-dark uppercase whitespace-nowrap text-[17vw] xl:text-[16vw]">
        MANAGIA
      </h1>
    </div>

    <!-- 3 Column Info Row -->
    <div class="w-full max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center mt-8 md:mt-12 px-2 hero-reveal" style="transition-delay: 100ms;">
      
      <!-- Left: Description -->
      <div class="text-left">
        <p class="font-sans text-xs md:text-sm text-surface-dark/80 font-medium leading-relaxed max-w-[280px]">
          A collective of MBA students redefining what a club can be. We build, we host, we play. We do everything.
        </p>
      </div>

      <!-- Center: CTA Button -->
      <div class="flex justify-start md:justify-center">
        <BaseButton to="https://forms.gle/managia-join-form" variant="primary" size="md">
          Get in Touch
        </BaseButton>
      </div>

      <!-- Right: Links -->
      <div class="flex flex-wrap justify-start md:justify-end gap-x-6 gap-y-2 font-sans text-[10px] md:text-xs font-bold tracking-widest uppercase text-surface-dark">
        <NuxtLink 
          v-for="link in NAV_LINKS" 
          :key="link.href" 
          :to="link.href" 
          class="hover:text-accent transition-colors relative group"
        >
          {{ link.label }}
          <span class="absolute -bottom-1 left-0 w-full h-[1px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
        </NuxtLink>
      </div>
      
    </div>

    <!-- Massive Image Container -->
    <div class="w-full max-w-[1800px] mx-auto mt-12 md:mt-16 relative flex-1 min-h-[40vh] md:min-h-[50vh] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl group hero-reveal" style="transition-delay: 200ms;">
      <img
        src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2400&auto=format&fit=crop"
        alt="Managia Community"
        class="absolute inset-0 w-full h-[120%] object-cover parallax-hero-img grayscale-[0.3] group-hover:grayscale-0 transition-all duration-700 ease-out -translate-y-[10%]"
      />
      <!-- Inner overlay for subtle depth -->
      <div class="absolute inset-0 bg-surface-dark/10 group-hover:bg-root transition-colors duration-700"></div>

      <!-- Circular Badge with Micro-Interactions -->
      <div 
        class="absolute bottom-6 right-6 md:bottom-12 md:right-12 w-32 h-32 md:w-40 md:h-40 bg-root rounded-full flex items-center justify-center shadow-card z-20 group/badge hover:scale-105 transition-transform duration-500 ease-out pointer-events-none"
      >
        <svg class="w-full h-full text-surface-dark animate-[spin_15s_linear_infinite]" viewBox="0 0 100 100">
          <path id="curve" fill="transparent" d="M 50 15 A 35 35 0 1 1 49.9 15" />
          <text class="font-mono text-[9px] md:text-[10px] font-bold tracking-[0.2em] uppercase" fill="currentColor">
            <textPath href="#curve" startOffset="0%">
              Innovation • Community • Culture • 
            </textPath>
          </text>
        </svg>
        <!-- Center Logo in Badge -->
        <img src="/logo-dark.svg" class="absolute w-10 h-10 md:w-12 md:h-12 opacity-90" alt="Logo" />
      </div>
    </div>

  </section>
</template>
