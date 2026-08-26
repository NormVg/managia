<template>
  <div
    ref="stickerRef"
    class="absolute cursor-grab select-none z-30 touch-none active:cursor-grabbing font-mono transition-shadow duration-300"
    :style="{
      top: `${sticker.initialY}px`,
      left: `${sticker.initialX}%`,
    }"
    @mouseenter="sound.playHover"
  >
    <div 
      class="px-4 py-2 rounded-lg border-2 shadow-2xl flex flex-col items-center justify-center text-center backdrop-blur-md animate-sticker-float"
      :style="{
        backgroundColor: sticker.bg,
        color: sticker.textColor,
        borderColor: sticker.borderColor,
      }"
    >
      <span class="text-xs font-black tracking-widest uppercase flex items-center gap-1.5">
        <span class="w-1.5 h-1.5 rounded-full bg-current animate-ping"></span>
        {{ sticker.text }}
      </span>
      <span v-if="sticker.subtext" class="text-[9px] font-bold opacity-80 tracking-tighter">
        {{ sticker.subtext }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import type { GenzSticker } from '~~/genz/constants/genzContent'
import { useDraggablePhysics } from '~~/genz/composables/useDraggablePhysics'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const props = defineProps<{
  sticker: GenzSticker
}>()

const stickerRef = ref<HTMLDivElement | null>(null)
const sound = useSoundEngine()
const { attachDraggable } = useDraggablePhysics()
let cleanup: (() => void) | null = null

onMounted(() => {
  if (stickerRef.value) {
    cleanup = attachDraggable(stickerRef.value, {
      initialX: 0,
      initialY: 0,
      initialRotate: props.sticker.initialRotate,
      onDrop: () => {
        sound.playClick()
      },
    })
  }
})

onUnmounted(() => {
  if (cleanup) cleanup()
})
</script>
