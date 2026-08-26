<template>
  <div 
    ref="containerRef"
    class="relative group/dither overflow-hidden rounded-xl bg-[#08080C] border border-white/10"
    :class="[aspectClass, className]"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Hidden source image for canvas processing -->
    <img 
      ref="imgRef" 
      :src="src" 
      :alt="alt || 'Image'" 
      crossorigin="anonymous"
      class="hidden"
      @load="processImage" 
      @error="handleImageError"
    />

    <!-- Shader Output Canvas (If canvas processing succeeds) -->
    <canvas 
      v-show="hasCanvasRendered"
      ref="canvasRef" 
      class="w-full h-full object-cover transition-all duration-700 ease-out"
      :class="isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'"
    ></canvas>

    <!-- CSS Dithered Fallback & Full Color Reveal -->
    <img 
      :src="src" 
      :alt="alt || 'Image'" 
      class="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out pointer-events-none"
      :class="[
        hasCanvasRendered 
          ? (isHovered ? 'scale-100 opacity-100' : 'scale-105 opacity-0')
          : (isHovered ? 'scale-100 opacity-100 filter-none' : 'scale-105 opacity-90 filter grayscale contrast-150 brightness-90')
      ]"
    />

    <!-- CRT Scanline Overlay -->
    <div class="absolute inset-0 genz-scanlines pointer-events-none opacity-40"></div>

    <!-- Mode Badge -->
    <div class="absolute bottom-2 left-2 px-2 py-0.5 bg-black/80 backdrop-blur-md rounded border border-white/20 text-[9px] font-mono text-[#CCFF00] tracking-widest uppercase pointer-events-none transition-opacity duration-300"
      :class="isHovered ? 'opacity-0' : 'opacity-80'"
    >
      {{ mode === 'ascii' ? 'ASCII_MATRIX' : 'BAYER_DITHER_2BIT' }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'

const props = withDefaults(
  defineProps<{
    src: string
    alt?: string
    mode?: 'dither' | 'ascii'
    aspect?: 'square' | 'video' | 'portrait' | 'wide'
    className?: string
    primaryColor?: string
    secondaryColor?: string
  }>(),
  {
    mode: 'dither',
    aspect: 'video',
    primaryColor: '#CCFF00',
    secondaryColor: '#07070A',
  }
)

const containerRef = ref<HTMLDivElement | null>(null)
const imgRef = ref<HTMLImageElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const isHovered = ref(false)
const hasCanvasRendered = ref(false)

const aspectClass = computed(() => {
  switch (props.aspect) {
    case 'square': return 'aspect-square'
    case 'portrait': return 'aspect-[3/4]'
    case 'wide': return 'aspect-[21/9]'
    default: return 'aspect-video'
  }
})

// 4x4 Bayer Dithering Matrix
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
]

const ASCII_RAMP = ' .:-=+*#%@'

const handleImageError = () => {
  hasCanvasRendered.value = false
}

const processImage = () => {
  const img = imgRef.value
  const canvas = canvasRef.value
  if (!img || !canvas) return

  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return

  const targetWidth = props.mode === 'ascii' ? 120 : 200
  const scale = targetWidth / (img.naturalWidth || 800)
  const targetHeight = Math.floor((img.naturalHeight || 600) * scale)

  canvas.width = targetWidth
  canvas.height = targetHeight

  try {
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight)
    const imgData = ctx.getImageData(0, 0, targetWidth, targetHeight)
    const data = imgData.data

    if (props.mode === 'ascii') {
      ctx.fillStyle = props.secondaryColor
      ctx.fillRect(0, 0, targetWidth, targetHeight)
      ctx.font = '8px monospace'
      ctx.fillStyle = props.primaryColor

      for (let y = 0; y < targetHeight; y += 6) {
        for (let x = 0; x < targetWidth; x += 4) {
          const idx = (y * targetWidth + x) * 4
          const r = data[idx]
          const g = data[idx + 1]
          const b = data[idx + 2]
          const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255
          const charIdx = Math.floor(brightness * (ASCII_RAMP.length - 1))
          const char = ASCII_RAMP[charIdx]
          if (char && char !== ' ') {
            ctx.fillText(char, x, y)
          }
        }
      }
    } else {
      const outData = ctx.createImageData(targetWidth, targetHeight)
      const out = outData.data

      for (let y = 0; y < targetHeight; y++) {
        for (let x = 0; x < targetWidth; x++) {
          const idx = (y * targetWidth + x) * 4
          const r = data[idx]
          const g = data[idx + 1]
          const b = data[idx + 2]
          const gray = 0.299 * r + 0.587 * g + 0.114 * b

          const threshold = (BAYER_4X4[y % 4][x % 4] / 16) * 255
          const isBright = gray > threshold

          if (isBright) {
            out[idx] = 204      // #CC
            out[idx + 1] = 255  // #FF
            out[idx + 2] = 0    // #00
            out[idx + 3] = 255
          } else {
            out[idx] = 7        // #07
            out[idx + 1] = 7    // #07
            out[idx + 2] = 10   // #0A
            out[idx + 3] = 255
          }
        }
      }
      ctx.putImageData(outData, 0, 0)
    }

    hasCanvasRendered.value = true
  } catch (e) {
    // Cross-origin fallback without error
    hasCanvasRendered.value = false
  }
}

onMounted(() => {
  if (imgRef.value && imgRef.value.complete) {
    processImage()
  }
})
</script>
