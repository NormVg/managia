<template>
  <div
    v-if="isTransitioning"
    ref="rootRef"
    class="fixed inset-0 z-[999] overflow-hidden select-none bbd2 transition-opacity duration-700 ease-out"
    :class="[
      portrait ? 'bbd2--portrait' : '',
      transitionStage === 'reveal_new_site' ? 'opacity-0 pointer-events-none' : 'opacity-100',
      transitionStage === 'shattering' ? 'bbd2--shattering pointer-events-none' : '',
      isInteractiveStage ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none',
    ]"
    @click="handleGlassClick"
    @touchstart.passive="handleTouchStart"
    aria-hidden="true"
  >
    <!-- 1. Pure Black Abyss Backdrop (Fades in over 1.4s to smoothly submerge website) -->
    <div class="absolute inset-0 bg-[#030407]">
      <div class="bbd2-bg" />
    </div>

    <!-- 2. Glass Stage (Slowly emerges from the abyss over 1.6s) -->
    <div
      class="bbd2-stage transition-all duration-1000 ease-out"
      :class="isGlassVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'"
    >
      
      <!-- Exposed Under Title in the Gaps (REMOVED completely on shatter) -->
      <div 
        v-if="transitionStage === 'glass_emerging' || transitionStage === 'glass_interactive'"
        class="bbd2-title bbd2-title--under"
        aria-hidden="true"
      >
        <span class="tracking-tighter font-black text-white/20">{{ displayTitle }}</span>
      </div>

      <!-- Medial Axis Fracture Cracks Network (REMOVED completely on shatter) -->
      <svg
        v-if="transitionStage === 'glass_emerging' || transitionStage === 'glass_interactive'"
        class="bbd2-cracks"
        :viewBox="`0 0 ${cracks.w} ${cracks.h}`"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g class="bbd2-cracks-glow">
          <path v-for="(d, i) in cracks.main" :key="`glow-${i}`" :d="d" />
        </g>
        <g class="bbd2-cracks-line">
          <path v-for="(d, i) in cracks.main" :key="`line-${i}`" :d="d" />
        </g>
        <g class="bbd2-cracks-fine">
          <path v-for="(d, i) in cracks.fine" :key="`fine-${i}`" :d="d" />
        </g>
      </svg>

      <!-- 3D Shard Glass Pane -->
      <div 
        v-if="transitionStage !== 'reveal_new_site'"
        class="bbd2-pane" 
        aria-hidden="true"
      >
        <div
          v-for="(p, i) in pieces"
          :key="p.id"
          :data-shard="p.id"
          class="bbd2-shard"
          :style="{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.w}%`,
            height: `${p.h}%`,
            zIndex: 10 + (2 - p.ring),
          }"
        >
          <div
            class="bbd2-inlay"
            :style="{
              WebkitMaskImage: `url(${assetsBase}/${atlasInfo.url})`,
              maskImage: `url(${assetsBase}/${atlasInfo.url})`,
              WebkitMaskSize: getSprite(p.id).backgroundSize,
              maskSize: getSprite(p.id).backgroundSize,
              WebkitMaskPosition: getSprite(p.id).backgroundPosition,
              maskPosition: getSprite(p.id).backgroundPosition,
            }"
          >
            <!-- Real Glass Texture Layer -->
            <div
              class="bbd2-glassimg"
              :style="{
                backgroundImage: `url(${assetsBase}/${atlasInfo.url})`,
                backgroundSize: getSprite(p.id).backgroundSize,
                backgroundPosition: getSprite(p.id).backgroundPosition,
              }"
            />

            <!-- Inlaid Sliced Title (MANAGIA) inside each shard -->
            <div
              class="bbd2-slice"
              :style="{
                width: `${10000 / p.w}%`,
                height: `${10000 / p.h}%`,
                left: `${-(p.x / p.w) * 100}%`,
                top: `${-(p.y / p.h) * 100}%`,
                ['--jt' as string]: `translate(${jitters[i].tx.toFixed(1)}px, ${jitters[i].ty.toFixed(1)}px) rotate(${jitters[i].rot.toFixed(2)}deg)`,
              }"
            >
              <span class="tracking-tighter font-black">{{ displayTitle }}</span>
            </div>

            <!-- Specular Highlight Sheen -->
            <div class="bbd2-specular" />
          </div>
        </div>
      </div>

    </div>

    <!-- 3. Interactive "Tap on the Glass" Signal -->
    <div
      v-if="transitionStage === 'glass_interactive'"
      class="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-700 w-max max-w-[90vw]"
    >
      <div class="px-5 py-2 sm:px-6 sm:py-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 shadow-[0_0_30px_rgba(255,255,255,0.12)] font-mono text-[11px] sm:text-xs text-white/90 tracking-widest uppercase animate-pulse text-center">
        TAP ON THE GLASS TO SHATTER
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useMode } from '~~/genz/composables/useMode'
import { useSoundEngine } from '~~/genz/composables/useSoundEngine'

const { isTransitioning, transitionStage, transitionOrigin, triggerShatter } = useMode()
const sound = useSoundEngine()

const rootRef = ref<HTMLElement | null>(null)
const portrait = ref(false)
const assetsBase = 'https://cdn.jsdelivr.net/gh/gughigug/broken-by-design-assets@main'
const displayTitle = 'UNMANAGED'

const isGlassVisible = computed(() => {
  return (
    transitionStage.value === 'glass_emerging' ||
    transitionStage.value === 'glass_interactive' ||
    transitionStage.value === 'shattering'
  )
})

const isInteractiveStage = computed(() => {
  return (
    transitionStage.value === 'glass_emerging' ||
    transitionStage.value === 'glass_interactive'
  )
})

type Piece = {
  id: string
  x: number
  y: number
  w: number
  h: number
  cx: number
  cy: number
  ring: number
}

type SpringState = {
  rx: number
  ry: number
  rz: number
  tz: number
  px: number
  py: number
  sc: number
  vx?: number
  vy?: number
  vz?: number
  vrx?: number
  vry?: number
  vrz?: number
  opacity?: number
}

const DESKTOP: Piece[] = [
  { id: 'desktop-01a', x: 80.214, y: 5.299, w: 15.445, h: 72.943, cx: 87.96, cy: 41.83, ring: 2 },
  { id: 'desktop-01b', x: 92.39, y: 31.004, w: 6.144, h: 52.762, cx: 95.32, cy: 58.4, ring: 2 },
  { id: 'desktop-02a', x: 31.285, y: 7.44, w: 15.614, h: 40.023, cx: 38.98, cy: 27.34, ring: 1 },
  { id: 'desktop-02b', x: 5.073, y: 6.313, w: 31.567, h: 39.572, cx: 20.94, cy: 26.04, ring: 1 },
  { id: 'desktop-02c', x: 4.791, y: 9.808, w: 19.786, h: 25.93, cx: 14.63, cy: 22.6, ring: 1 },
  { id: 'desktop-03a', x: 18.771, y: 38.444, w: 28.636, h: 52.649, cx: 32.92, cy: 64.66, ring: 1 },
  { id: 'desktop-03b', x: 4.735, y: 35.964, w: 15.558, h: 11.612, cx: 12.63, cy: 41.88, ring: 1 },
  { id: 'desktop-03c', x: 3.044, y: 46.111, w: 26.719, h: 45.547, cx: 16.52, cy: 68.43, ring: 1 },
  { id: 'desktop-04a', x: 42.785, y: 7.892, w: 25.536, h: 36.077, cx: 55.55, cy: 25.82, ring: 0 },
  { id: 'desktop-04b', x: 50.057, y: 7.554, w: 34.16, h: 29.876, cx: 67.08, cy: 22.55, ring: 0 },
  { id: 'desktop-05a', x: 37.655, y: 46.786, w: 14.149, h: 18.489, cx: 44.79, cy: 55.86, ring: 0 },
  { id: 'desktop-05b', x: 46.11, y: 37.88, w: 34.611, h: 26.945, cx: 63.28, cy: 51.24, ring: 0 },
  { id: 'desktop-06a', x: 44.645, y: 68.659, w: 32.694, h: 24.464, cx: 60.94, cy: 80.5, ring: 0 },
  { id: 'desktop-06b', x: 47.238, y: 66.404, w: 26.945, h: 12.852, cx: 60.85, cy: 72.55, ring: 0 },
  { id: 'desktop-07a', x: 74.972, y: 57.61, w: 12.12, h: 34.498, cx: 81.14, cy: 74.69, ring: 2 },
  { id: 'desktop-07b', x: 84.273, y: 66.855, w: 10.654, h: 25.028, cx: 89.54, cy: 79.65, ring: 2 },
]

const MOBILE: Piece[] = [
  { id: 'mobile-01a', x: 51.817, y: 3.633, w: 39.625, h: 22.343, cx: 71.45, cy: 14.78, ring: 2 },
  { id: 'mobile-01b', x: 7.972, y: 4.338, w: 60.258, h: 19.469, cx: 38.39, cy: 14.13, ring: 2 },
  { id: 'mobile-01c', x: 59.789, y: 3.958, w: 13.013, h: 5.369, cx: 66.3, cy: 6.81, ring: 2 },
  { id: 'mobile-02a', x: 7.034, y: 19.36, w: 36.811, h: 34.111, cx: 25.44, cy: 36.36, ring: 0 },
  { id: 'mobile-02b', x: 10.082, y: 18.872, w: 48.886, h: 24.024, cx: 34.23, cy: 30.99, ring: 0 },
  { id: 'mobile-03a', x: 10.316, y: 69.685, w: 35.287, h: 13.178, cx: 27.84, cy: 76.36, ring: 1 },
  { id: 'mobile-03b', x: 9.144, y: 73.59, w: 60.844, h: 22.397, cx: 39.62, cy: 84.6, ring: 1 },
  { id: 'mobile-04a', x: 8.91, y: 55.965, w: 67.057, h: 22.56, cx: 42.38, cy: 67.14, ring: 0 },
  { id: 'mobile-04b', x: 13.834, y: 52.603, w: 56.389, h: 11.714, cx: 41.79, cy: 58.6, ring: 0 },
  { id: 'mobile-04c', x: 42.556, y: 56.508, w: 47.831, h: 13.503, cx: 66.0, cy: 63.31, ring: 0 },
  { id: 'mobile-05a', x: 63.54, y: 11.985, w: 29.426, h: 14.479, cx: 78.43, cy: 19.28, ring: 1 },
  { id: 'mobile-05b', x: 57.796, y: 16.595, w: 34.584, h: 28.145, cx: 75.03, cy: 30.56, ring: 1 },
  { id: 'mobile-06a', x: 61.313, y: 71.529, w: 26.495, h: 24.403, cx: 74.68, cy: 83.73, ring: 2 },
  { id: 'mobile-06b', x: 76.905, y: 67.462, w: 14.42, h: 18.113, cx: 83.76, cy: 76.57, ring: 2 },
  { id: 'mobile-07a', x: 32.474, y: 46.312, w: 54.396, h: 10.521, cx: 58.97, cy: 51.44, ring: 0 },
  { id: 'mobile-07b', x: 43.494, y: 37.961, w: 48.3, h: 18.872, cx: 67.53, cy: 47.37, ring: 0 },
]

const ATLAS = {
  desktop: { url: 'atlas-desktop.png', w: 900, h: 2807 },
  mobile: { url: 'atlas-mobile.png', w: 900, h: 3287 },
}

const ATLAS_RECTS: Record<string, Record<string, [number, number, number, number]>> = {
  desktop: {
    'desktop-01a': [2, 2, 274, 647],
    'desktop-01b': [278, 2, 109, 468],
    'desktop-02a': [478, 651, 277, 355],
    'desktop-02b': [2, 1057, 560, 351],
    'desktop-02c': [2, 2240, 351, 230],
    'desktop-03a': [389, 2, 508, 467],
    'desktop-03b': [482, 2691, 276, 103],
    'desktop-03c': [2, 651, 474, 404],
    'desktop-04a': [2, 1410, 453, 320],
    'desktop-04b': [2, 1732, 606, 265],
    'desktop-05a': [584, 2472, 251, 164],
    'desktop-05b': [2, 1999, 614, 239],
    'desktop-06a': [2, 2472, 580, 217],
    'desktop-06b': [2, 2691, 478, 114],
    'desktop-07a': [457, 1410, 215, 306],
    'desktop-07b': [355, 2240, 189, 222],
  },
  mobile: {
    'mobile-01a': [523, 1496, 338, 412],
    'mobile-01b': [2, 1911, 514, 359],
    'mobile-01c': [468, 3091, 111, 99],
    'mobile-02a': [2, 2, 314, 629],
    'mobile-02b': [2, 633, 417, 443],
    'mobile-03a': [412, 2622, 301, 243],
    'mobile-03b': [2, 1496, 519, 413],
    'mobile-04a': [2, 1078, 572, 416],
    'mobile-04b': [2, 2873, 481, 216],
    'mobile-04c': [2, 2622, 408, 249],
    'mobile-05a': [541, 2272, 251, 267],
    'mobile-05b': [318, 2, 295, 519],
    'mobile-06a': [615, 2, 226, 450],
    'mobile-06b': [416, 2272, 123, 334],
    'mobile-07a': [2, 3091, 464, 194],
    'mobile-07b': [2, 2272, 412, 348],
  },
}

const CRACKS: Record<string, { w: number; h: number; main: string[]; fine: string[] }> = {
  desktop: {
    w: 1774,
    h: 887,
    main: [
      "M1616 807L1432 812L1402 805L1397 797L1385 790", "M769 404L812 402L1359 327L1381 321",
      "M1381 321L1390 300L1443 241L1467 231", "M1381 321L1386 326L1410 329L1435 338",
      "M695 402L701 391L724 374L747 365", "M656 484L629 473L611 455L604 434",
      "M1436 339L1436 379L1428 438L1404 489", "M1122 817L1135 817",
      "M832 590L835 587L854 586L895 587", "M657 484L660 481L664 443L670 430",
      "M696 403L706 403L708 408", "M75 501L89 329L102 318L124 310L136 298",
      "M1318 543L1321 583", "M110 765L78 711", "M918 817L1014 817", "M62 661L66 629",
      "M852 646L846 640L832 591", "M129 61L814 67L842 90", "M173 805L720 807L735 803L756 778L777 770",
      "M819 816L809 814L789 801L783 775L778 770", "M1174 818L1331 818", "M853 646L870 639L888 615L895 588",
      "M834 816L877 816", "M1667 796L1681 773L1688 750", "M748 365L762 385L768 403",
      "M1436 338L1442 331L1467 265L1470 237", "M94 267L87 239L92 100", "M1320 584L1283 582L1274 573",
      "M1403 490L1358 504L1331 525L1318 542", "M1689 749L1716 741L1729 732", "M1273 572L910 581L896 587",
      "M1274 571L1293 550L1317 543", "M696 420L763 409L768 404", "M1673 115L1674 131",
      "M1621 806L1640 806", "M75 503L66 597L66 628", "M1508 127L1500 119L1497 105L1487 86L1480 79L1465 75L1286 69L884 64L867 68L853 84L842 90",
      "M1508 127L1527 115L1541 80L1556 63L1579 56L1633 54", "M1508 127L1502 152L1468 230",
      "M778 769L781 757L843 671L852 647", "M1675 133L1736 671", "M1404 490L1434 526L1688 749",
      "M1384 789L1380 759L1321 585", "M604 433L608 429L664 429", "M1383 790L1370 806L1341 818",
      "M842 90L835 131L753 337L748 364", "M95 268L112 280L125 284L136 298", "M831 590L819 587L685 518L664 502L657 485",
      "M688 418L694 403", "M136 298L494 342L510 351L603 433", "M687 419L670 430"
    ],
    fine: [
      "M82 502L76 502", "M1468 231L1469 236", "M1653 60L1665 71", "M94 268L88 272",
      "M1671 98L1671 103", "M63 685L66 691", "M1039 817L1029 817", "M664 430L652 442",
      "M1457 249L1468 237", "M696 418L705 409", "M665 430L670 430", "M93 97L93 93",
      "M1737 680L1737 675", "M1672 111L1672 106", "M61 666L61 674", "M688 419L695 419",
      "M1670 89L1670 93", "M117 777L111 767", "M1738 689L1738 684", "M93 85L93 89", "M1739 697L1739 692"
    ]
  },
  mobile: {
    w: 853,
    h: 1844,
    main: [
      "M579 81L594 81", "M609 1745L596 1754L570 1762", "M610 1744L605 1710L518 1517L505 1465",
      "M489 691L508 709L684 822L725 835", "M576 82L561 82", "M265 925L272 965",
      "M751 1230L763 1210L767 1195L769 1121L766 1102L748 1079L742 1059", "M162 106L147 106",
      "M491 626L501 636L509 634", "M750 1231L725 1236L691 1257L527 1455L505 1465"
    ],
    fine: ["M761 1403L761 1411", "M703 74L711 74", "M741 1635L741 1625"]
  }
}

const pieces = computed(() => (portrait.value ? MOBILE : DESKTOP))
const setKey = computed(() => (portrait.value ? 'mobile' : 'desktop'))
const atlasInfo = computed(() => ATLAS[setKey.value])
const cracks = computed(() => CRACKS[setKey.value] || CRACKS.desktop)

function spriteStyle(key: 'desktop' | 'mobile', id: string) {
  const sheet = ATLAS[key]
  const rect = (ATLAS_RECTS[key] && ATLAS_RECTS[key][id]) || [0, 0, 100, 100]
  const sx = rect[0], sy = rect[1], fw = rect[2], fh = rect[3]
  const sizeX = (sheet.w / fw) * 100
  const sizeY = (sheet.h / fh) * 100
  const posX = sheet.w > fw ? (sx / (sheet.w - fw)) * 100 : 0
  const posY = sheet.h > fh ? (sy / (sheet.h - fh)) * 100 : 0
  return {
    backgroundSize: sizeX.toFixed(3) + '% ' + sizeY.toFixed(3) + '%',
    backgroundPosition: posX.toFixed(3) + '% ' + posY.toFixed(3) + '%',
  }
}

const getSprite = (id: string) => spriteStyle(setKey.value, id)

function jitter(seed: number) {
  const r = (n: number) => {
    const s = Math.sin(seed * 127.1 + n * 311.7) * 43758.5453
    return s - Math.floor(s)
  }
  return {
    tx: (r(1) - 0.5) * 14,
    ty: (r(2) - 0.5) * 10,
    rot: (r(3) - 0.5) * 2.4,
  }
}

const jitters = computed(() => pieces.value.map((_, i) => jitter(i + 1)))

function baseOf(id: string, seed: number): SpringState {
  const r = (n: number) => {
    const s = Math.sin(seed * 91.7 + n * 269.5) * 43758.5453
    return s - Math.floor(s)
  }
  return {
    rx: (r(1) - 0.5) * 3.4,
    ry: (r(2) - 0.5) * 4.2,
    rz: 0,
    tz: r(3) * 16,
    px: 0,
    py: 0,
    sc: 1,
  }
}

function toTransform(s: SpringState) {
  return (
    `translate3d(${s.px.toFixed(2)}px, ${s.py.toFixed(2)}px, ${s.tz.toFixed(2)}px)` +
    ` rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg) rotateZ(${s.rz.toFixed(2)}deg)` +
    ` scale(${s.sc.toFixed(4)})`
  )
}

let curStates: SpringState[] = []
let tgtStates: SpringState[] = []
let shardEls: HTMLElement[] = []
let springRaf = 0
let shatterRaf = 0
let cleanups: (() => void)[] = []

const handleResize = () => {
  if (typeof window === 'undefined') return
  portrait.value = window.innerWidth < window.innerHeight
}

const setupInteractiveGlass = () => {
  const root = rootRef.value
  if (!root) return

  handleResize()
  const P = pieces.value
  shardEls = Array.from(root.querySelectorAll<HTMLElement>('[data-shard]'))

  curStates = shardEls.map((_, i) => baseOf(P[i].id, i + 1))
  tgtStates = shardEls.map((_, i) => baseOf(P[i].id, i + 1))

  const hovered = new Set<number>()
  let globalX = 0
  let globalY = 0

  const wake = () => {
    cancelAnimationFrame(springRaf)
    springRaf = requestAnimationFrame(springTick)
  }

  const springTick = () => {
    if (transitionStage.value === 'shattering' || transitionStage.value === 'reveal_new_site') return
    let alive = false
    const k = 0.14
    for (let i = 0; i < shardEls.length; i++) {
      const c = curStates[i]
      const t = tgtStates[i]
      c.rx += (t.rx - c.rx) * k
      c.ry += (t.ry - c.ry) * k
      c.tz += (t.tz - c.tz) * k
      c.px += (t.px - c.px) * k
      c.py += (t.py - c.py) * k
      c.sc += (t.sc - c.sc) * k
      shardEls[i].style.transform = toTransform(c)
      const d = Math.abs(t.rx - c.rx) + Math.abs(t.ry - c.ry) + Math.abs(t.tz - c.tz) + Math.abs(t.px - c.px)
      if (d > 0.01) alive = true
    }
    if (alive) springRaf = requestAnimationFrame(springTick)
  }

  const setParallax = () => {
    for (let i = 0; i < shardEls.length; i++) {
      if (hovered.has(i)) continue
      const b = baseOf(P[i].id, i + 1)
      const depth = 1 - P[i].ring * 0.32
      tgtStates[i].px = b.px - globalX * 24 * depth
      tgtStates[i].py = b.py - globalY * 18 * depth
      tgtStates[i].rx = b.rx + globalY * 3.2 * depth
      tgtStates[i].ry = b.ry - globalX * 4 * depth
      tgtStates[i].tz = b.tz
      tgtStates[i].sc = b.sc
    }
  }

  const onPointerMoveRoot = (e: PointerEvent) => {
    const r = root.getBoundingClientRect()
    globalX = (e.clientX - r.left) / r.width - 0.5
    globalY = (e.clientY - r.top) / r.height - 0.5
    setParallax()
    wake()
  }

  root.addEventListener('pointermove', onPointerMoveRoot)
  cleanups.push(() => root.removeEventListener('pointermove', onPointerMoveRoot))

  shardEls.forEach((el, i) => {
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const lx = (e.clientX - r.left) / r.width - 0.5
      const ly = (e.clientY - r.top) / r.height - 0.5
      const b = baseOf(P[i].id, i + 1)
      tgtStates[i].rx = b.rx - ly * 14
      tgtStates[i].ry = b.ry + lx * 17
      tgtStates[i].tz = b.tz + 92
      tgtStates[i].sc = 1.035
      wake()
    }

    const onEnter = () => {
      hovered.add(i)
      el.classList.add('bbd2-shard--hot')
      sound.playCrack()
    }

    const onLeave = () => {
      hovered.delete(i)
      el.classList.remove('bbd2-shard--hot')
      Object.assign(tgtStates[i], baseOf(P[i].id, i + 1))
      setParallax()
      wake()
    }

    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)

    cleanups.push(() => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
    })
  })

  // Smooth Glass Emergence Entrance from the Abyss
  shardEls.forEach((el, i) => {
    const p = P[i]
    const rest = toTransform(baseOf(p.id, i + 1))
    const dx = p.cx - 50
    const dy = p.cy - 50
    const dist = Math.hypot(dx, dy) || 1
    const ux = dx / dist
    const uy = dy / dist

    el.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(${ux * 80}px, ${uy * 80}px, 200px) rotateX(${uy * -8}deg) rotateY(${ux * 8}deg)`,
          filter: 'brightness(1.8) blur(3px)',
        },
        {
          opacity: 1,
          transform: rest,
          filter: 'brightness(1) blur(0px)',
          offset: 0.8,
        },
        { opacity: 1, transform: rest, filter: 'none' },
      ],
      {
        duration: 1400,
        delay: 100,
        easing: 'cubic-bezier(.16,1,.3,1)',
        fill: 'backwards',
      }
    )
  })

  wake()
}

const handleGlassClick = (e: MouseEvent) => {
  if (transitionStage.value !== 'glass_interactive' && transitionStage.value !== 'glass_emerging') return
  triggerShatter({ x: e.clientX, y: e.clientY })
}

const handleTouchStart = (e: TouchEvent) => {
  if (transitionStage.value !== 'glass_interactive' && transitionStage.value !== 'glass_emerging') return
  if (e.touches && e.touches[0]) {
    const t = e.touches[0]
    triggerShatter({ x: t.clientX, y: t.clientY })
  }
}

// When Stage changes to 'shattering', blast the shards apart cleanly
const startShatterExplosion = (originX: number, originY: number) => {
  cancelAnimationFrame(springRaf)
  sound.playGlassShatter()

  const P = pieces.value
  const normOriginX = (originX / window.innerWidth) * 100 || 50
  const normOriginY = (originY / window.innerHeight) * 100 || 50

  curStates.forEach((c, i) => {
    const p = P[i]
    const dx = p.cx - normOriginX
    const dy = p.cy - normOriginY
    const dist = Math.hypot(dx, dy) || 1

    c.vx = (dx / dist) * (18 + Math.random() * 22)
    c.vy = (dy / dist) * (16 + Math.random() * 18) - (12 + Math.random() * 12)
    c.vz = 100 + Math.random() * 200
    c.vrx = (Math.random() - 0.5) * 12
    c.vry = (Math.random() - 0.5) * 14
    c.vrz = (Math.random() - 0.5) * 10
    c.opacity = 1
  })

  const startTime = performance.now()
  const gravity = 1.2

  const shatterTick = (now: number) => {
    const elapsed = now - startTime

    for (let i = 0; i < shardEls.length; i++) {
      const c = curStates[i]
      c.px += c.vx!
      c.py += c.vy!
      c.tz += c.vz!
      c.vy! += gravity
      c.rx += c.vrx!
      c.ry += c.vry!
      c.rz += c.vrz!
      c.opacity = Math.max(0, 1 - elapsed / 600)

      shardEls[i].style.transform = toTransform(c)
      shardEls[i].style.opacity = c.opacity.toString()
    }

    if (elapsed < 700) {
      shatterRaf = requestAnimationFrame(shatterTick)
    }
  }

  shatterRaf = requestAnimationFrame(shatterTick)
}

watch(transitionStage, (stage) => {
  if (stage === 'glass_emerging') {
    requestAnimationFrame(() => {
      setupInteractiveGlass()
    })
  } else if (stage === 'shattering') {
    const origin = transitionOrigin.value || { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    startShatterExplosion(origin.x, origin.y)
  }
})

onMounted(() => {
  if (typeof window !== 'undefined') {
    handleResize()
    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('orientationchange', handleResize, { passive: true })
  }
})

onUnmounted(() => {
  cancelAnimationFrame(springRaf)
  cancelAnimationFrame(shatterRaf)
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', handleResize)
    window.removeEventListener('orientationchange', handleResize)
  }
  cleanups.forEach((fn) => fn())
})
</script>

<style scoped>
/* ─── Broken By Design Shard & Inlay Styles ─────────────────────────── */

.bbd2 {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  isolation: isolate;
  background: #030407;
  perspective: 1250px;
  container-type: inline-size;
  font-family: 'Space Grotesk', 'Sora', sans-serif;
  user-select: none;
  touch-action: none;
}

.bbd2-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background:
    radial-gradient(ellipse 62% 50% at 50% 42%, rgba(125, 150, 200, 0.15), transparent 62%),
    radial-gradient(ellipse 100% 80% at 50% 118%, rgba(45, 55, 90, 0.25), transparent 60%),
    #030407;
}

.bbd2-stage {
  position: absolute;
  inset: 4% 3%;
}

.bbd2-title,
.bbd2-slice {
  position: absolute;
  display: grid;
  place-items: center;
  pointer-events: none;
  white-space: nowrap;
  font-weight: 900;
  font-size: clamp(36px, 13cqw, 210px);
  letter-spacing: -0.04em;
  line-height: 1;
}

.bbd2--portrait .bbd2-title,
.bbd2--portrait .bbd2-slice {
  font-size: clamp(32px, 13cqw, 110px);
  letter-spacing: -0.03em;
}

.bbd2-title {
  inset: 0;
  z-index: 1;
  opacity: 0;
  animation: bbd2-cracks-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.bbd2-title--under span {
  color: rgba(188, 198, 220, 0.25);
}

.bbd2-cracks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  pointer-events: none;
  opacity: 0;
  animation: bbd2-cracks-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes bbd2-cracks-in {
  to { opacity: 1; }
}

.bbd2-cracks path {
  fill: none;
  vector-effect: non-scaling-stroke;
}

.bbd2-cracks-line path {
  stroke: rgba(200, 225, 255, 0.7);
  stroke-width: 1.5;
}

.bbd2-cracks-glow path {
  stroke: rgba(170, 215, 255, 0.3);
  stroke-width: 4;
}

.bbd2-cracks-fine path {
  stroke: rgba(198, 214, 244, 0.35);
  stroke-width: 1;
}

.bbd2-pane {
  position: absolute;
  inset: 0;
  z-index: 5;
  transform-style: preserve-3d;
  pointer-events: none;
}

.bbd2-shard {
  position: absolute;
  transform-origin: 50% 50%;
  will-change: transform, opacity;
  pointer-events: auto;
  transition: filter 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.bbd2-shard--hot {
  z-index: 40 !important;
  filter:
    brightness(1.3)
    drop-shadow(0 42px 54px rgba(0, 0, 0, 0.8))
    drop-shadow(0 0 30px rgba(150, 185, 255, 0.25));
}

.bbd2-inlay {
  position: absolute;
  inset: 0;
  overflow: hidden;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  pointer-events: none;
}

.bbd2-glassimg {
  position: absolute;
  inset: 0;
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

.bbd2-glassimg::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      132deg,
      rgba(165, 185, 232, 0.22) 0%,
      rgba(165, 185, 232, 0.06) 30%,
      transparent 46%,
      transparent 60%,
      rgba(112, 96, 178, 0.15) 100%
    );
  mix-blend-mode: screen;
}

.bbd2-slice > span {
  color: rgba(222, 238, 255, 0.85);
  mix-blend-mode: screen;
  filter: blur(0.2px);
  transform: var(--jt);
  text-shadow: 0 0 16px rgba(165, 210, 255, 0.5);
}

.bbd2-specular {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      45% 45% at 50% 50%,
      rgba(205, 235, 255, 0.4),
      rgba(140, 180, 240, 0.12) 46%,
      transparent 72%
    );
  mix-blend-mode: screen;
}
</style>
