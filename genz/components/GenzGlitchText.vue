<template>
  <span 
    class="inline-block cursor-pointer select-none font-display font-bold tracking-tight"
    :class="[className]"
    @mouseenter="triggerGlitch"
  >
    {{ displayText }}
  </span>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = withDefaults(
  defineProps<{
    text: string
    className?: string
    autoCycle?: boolean
  }>(),
  {
    className: '',
    autoCycle: false,
  }
)

const GLYPHS = 'ABCDEF0123456789!@#$%^&*<>[]{}~'
const displayText = ref(props.text)
let intervalId: number | null = null

const triggerGlitch = () => {
  if (intervalId) clearInterval(intervalId)
  
  let iteration = 0
  const maxIterations = props.text.length

  intervalId = window.setInterval(() => {
    displayText.value = props.text
      .split('')
      .map((char, index) => {
        if (index < iteration) {
          return props.text[index]
        }
        if (char === ' ') return ' '
        return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      })
      .join('')

    if (iteration >= maxIterations) {
      if (intervalId) clearInterval(intervalId)
      displayText.value = props.text
    }

    iteration += 1 / 3
  }, 30)
}

onMounted(() => {
  if (props.autoCycle) {
    // Prime frequency for kinetic rhythm
    setInterval(() => {
      triggerGlitch()
    }, 7900)
  }
})
</script>
