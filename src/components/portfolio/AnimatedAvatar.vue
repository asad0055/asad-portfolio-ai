<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'

defineProps<{
  imgClass?: string
}>()

// All coordinates below are pixels in public/avatar.png (544 x 1721).
// If that image changes, the eyes must be traced again.
type Point = [number, number]
// Start point followed by two cubic bezier segments
type Curve = Point[]

interface Eye {
  iris: Point
  irisRadius: number
  pupilRadius: number
  glint: Point
  glintRadius: number
  upper: Curve
  lower: Curve
  lash: Curve
  sclera: [string, string]
  lid: [string, string]
}

const eyes: Eye[] = [
  {
    iris: [252.5, 188],
    irisRadius: 13.6,
    pupilRadius: 8.6,
    glint: [257.7, 185],
    glintRadius: 1.8,
    upper: [[225.3, 190.5], [229, 183], [237, 177], [247, 176.5], [257, 176], [264.5, 181], [266, 190]],
    lower: [[225.3, 190.5], [227, 196.5], [235, 201], [245, 201.4], [255, 201.5], [267, 200.5], [266, 190]],
    lash: [[222, 190], [224, 181], [234, 173.5], [248, 173.2], [259, 173.2], [268, 181], [267.5, 190]],
    sclera: ['#b3a59e', '#cdbdb4'],
    lid: ['#7d4530', '#b87a5c'],
  },
  {
    iris: [338.3, 184],
    irisRadius: 13.3,
    pupilRadius: 8.1,
    glint: [344.7, 180],
    glintRadius: 2.1,
    upper: [[315.3, 190], [318, 181], [326, 172], [340, 171.8], [351, 171.8], [359.5, 178.5], [364.5, 187]],
    lower: [[315.3, 190], [317, 196], [329, 197.3], [340, 197], [350, 196.3], [359, 192], [364.5, 187]],
    lash: [[313.5, 188], [316, 178], [326, 169], [340, 168.8], [353, 168.8], [363, 177], [366.5, 185]],
    sclera: ['#dcc3b3', '#f5e6dc'],
    lid: ['#b8734f', '#dc9a78'],
  },
]

const MAX_LOOK_X = 6
const MAX_LOOK_Y = 3.5
const MAX_TILT = 5
const BLINK_CLOSE_MS = 80
const BLINK_HOLD_MS = 60
const BLINK_OPEN_MS = 130

const uid = useId()
const root = ref<HTMLElement | null>(null)
const figure = ref<HTMLElement | null>(null)
const animated = ref(true)

const look = ref<Point>([0, 0])
const blink = ref(0)

const segments = (curve: Curve) =>
  `C${curve.slice(1, 4).join(' ')} C${curve.slice(4, 7).join(' ')}`

const openingPath = (eye: Eye) =>
  `M${eye.upper[0]} ${segments(eye.upper)} ${segments([...eye.lower].reverse())} Z`

// Edge of the upper eyelid: 0 = fully open, 1 = resting on the lower lid
const lidEdge = (eye: Eye, amount: number): Curve =>
  eye.upper.map(([x, y], i): Point => {
    const [lowerX, lowerY] = eye.lower[i]!
    return [x + (lowerX - x) * amount, y + (lowerY - y) * amount]
  })

const lidPath = (eye: Eye, amount: number) => {
  const edge = lidEdge(eye, amount).reverse()
  return `M${eye.lash[0]} ${segments(eye.lash)} L${edge[0]} ${segments(edge)} Z`
}

const lidLinePath = (eye: Eye, amount: number) => {
  const edge = lidEdge(eye, amount)
  return `M${edge[0]} ${segments(edge)}`
}

let frame = 0
let visible = false
let target: Point = [0, 0]
let tilt: Point = [0, 0]
let nextGlanceAt = 0
let nextBlinkAt = 0
let lastFrameAt = 0
let followsPointer = false
let observer: IntersectionObserver | null = null
let motionQuery: MediaQueryList | null = null

const randomBetween = (min: number, max: number) => min + Math.random() * (max - min)

const handlePointerMove = (event: PointerEvent) => {
  if (event.pointerType === 'touch' || !visible || !root.value) return

  followsPointer = true

  const box = root.value.getBoundingClientRect()
  // Midpoint between the eyes
  const x = event.clientX - (box.left + box.width * 0.543)
  const y = event.clientY - (box.top + box.height * 0.108)
  const reach = Math.hypot(x, y) + 160

  target = [x / reach, y / reach]
}

const handlePointerLeave = () => {
  followsPointer = false
  target = [0, 0]
  nextGlanceAt = performance.now() + 2000
}

const blinkAmount = (now: number) => {
  const elapsed = now - nextBlinkAt

  if (elapsed < 0) return 0
  if (elapsed < BLINK_CLOSE_MS) return elapsed / BLINK_CLOSE_MS
  if (elapsed < BLINK_CLOSE_MS + BLINK_HOLD_MS) return 1

  const opening = (elapsed - BLINK_CLOSE_MS - BLINK_HOLD_MS) / BLINK_OPEN_MS
  if (opening < 1) return 1 - opening

  // Now and then, blink twice in a row
  nextBlinkAt = now + (Math.random() < 0.15 ? 120 : randomBetween(2500, 6000))
  return 0
}

const animate = (now: number) => {
  const delta = Math.min(now - lastFrameAt, 100)
  lastFrameAt = now

  // Without a mouse, look around a little
  if (!followsPointer && now > nextGlanceAt) {
    target = Math.random() < 0.5
      ? [0, 0]
      : [randomBetween(-0.7, 0.7), randomBetween(-0.3, 0.4)]
    nextGlanceAt = now + randomBetween(1500, 4000)
  }

  const eyeEase = 1 - Math.exp(-delta / 70)
  const tiltEase = 1 - Math.exp(-delta / 220)
  const [lookX, lookY] = look.value
  const nextLook: Point = [
    lookX + (target[0] * MAX_LOOK_X - lookX) * eyeEase,
    lookY + (target[1] * MAX_LOOK_Y - lookY) * eyeEase,
  ]

  if (Math.hypot(nextLook[0] - lookX, nextLook[1] - lookY) > 0.002) {
    look.value = nextLook
  }

  tilt = [
    tilt[0] + (target[0] * MAX_TILT - tilt[0]) * tiltEase,
    tilt[1] + (target[1] * MAX_TILT * 0.4 - tilt[1]) * tiltEase,
  ]

  if (figure.value) {
    figure.value.style.transform =
      `perspective(1200px) rotateY(${tilt[0].toFixed(2)}deg) rotateX(${(-tilt[1]).toFixed(2)}deg)`
  }

  blink.value = blinkAmount(now)
  frame = requestAnimationFrame(animate)
}

const stop = () => {
  cancelAnimationFrame(frame)
  frame = 0
}

const update = () => {
  animated.value = !motionQuery?.matches

  if (animated.value && visible) {
    if (frame) return

    const now = performance.now()
    lastFrameAt = now
    nextBlinkAt = now + randomBetween(1200, 3000)
    frame = requestAnimationFrame(animate)
    return
  }

  stop()

  if (!animated.value && figure.value) {
    figure.value.style.transform = ''
  }
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', update)

  // Only animate while on screen. This also skips the copy hidden by CSS.
  observer = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1]?.isIntersecting ?? false
    update()
  })
  if (root.value) observer.observe(root.value)

  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', handlePointerLeave)
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  motionQuery?.removeEventListener('change', update)
  window.removeEventListener('pointermove', handlePointerMove)
  document.documentElement.removeEventListener('pointerleave', handlePointerLeave)
})
</script>

<template>
  <div ref="root" class="w-max">
    <div ref="figure" class="relative origin-bottom">
      <img
        src="/avatar.png"
        alt="Asad Ur Rehman avatar"
        class="block"
        :class="imgClass"
      />

      <svg
        v-if="animated"
        viewBox="0 0 544 1721"
        class="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <filter :id="`${uid}-soft`" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" />
          </filter>
          <filter :id="`${uid}-shade`" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>

          <radialGradient :id="`${uid}-iris`" cx="50%" cy="50%" r="50%">
            <stop offset="58%" stop-color="#4a2a14" />
            <stop offset="70%" stop-color="#8f5e30" />
            <stop offset="82%" stop-color="#7a4b22" />
            <stop offset="92%" stop-color="#3d2010" />
            <stop offset="100%" stop-color="#2c160b" />
          </radialGradient>

          <template v-for="(eye, i) in eyes" :key="i">
            <mask
              :id="`${uid}-opening-${i}`"
              maskUnits="userSpaceOnUse"
              x="200"
              y="150"
              width="190"
              height="70"
            >
              <path :d="openingPath(eye)" fill="#fff" :filter="`url(#${uid}-soft)`" />
            </mask>
            <linearGradient :id="`${uid}-sclera-${i}`" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" :stop-color="eye.sclera[0]" />
              <stop offset="1" :stop-color="eye.sclera[1]" />
            </linearGradient>
            <linearGradient :id="`${uid}-lid-${i}`" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" :stop-color="eye.lid[0]" />
              <stop offset="1" :stop-color="eye.lid[1]" />
            </linearGradient>
          </template>
        </defs>

        <g v-for="(eye, i) in eyes" :key="i">
          <g :mask="`url(#${uid}-opening-${i})`">
            <path :d="openingPath(eye)" :fill="`url(#${uid}-sclera-${i})`" />

            <g :transform="`translate(${look[0].toFixed(2)} ${look[1].toFixed(2)})`">
              <circle
                :cx="eye.iris[0]"
                :cy="eye.iris[1]"
                :r="eye.irisRadius"
                :fill="`url(#${uid}-iris)`"
                :filter="`url(#${uid}-soft)`"
              />
              <circle
                :cx="eye.iris[0]"
                :cy="eye.iris[1]"
                :r="eye.pupilRadius"
                fill="#0d0704"
                :filter="`url(#${uid}-soft)`"
              />
            </g>

            <!-- Shadow under the upper eyelid -->
            <path
              :d="lidLinePath(eye, 0)"
              fill="none"
              stroke="#1c0a04"
              stroke-opacity="0.75"
              stroke-width="9"
              :filter="`url(#${uid}-shade)`"
            />

            <circle
              :cx="eye.glint[0] + look[0] * 0.6"
              :cy="eye.glint[1] + look[1] * 0.6"
              :r="eye.glintRadius"
              fill="#fff"
              fill-opacity="0.95"
              :filter="`url(#${uid}-soft)`"
            />
          </g>

          <!-- Eyelid -->
          <g v-if="blink > 0" :opacity="Math.min(blink * 5, 1)">
            <path
              :d="lidPath(eye, blink)"
              :fill="`url(#${uid}-lid-${i})`"
              :filter="`url(#${uid}-soft)`"
            />
            <path
              :d="lidLinePath(eye, blink)"
              fill="none"
              stroke="#1f0c06"
              stroke-width="2.4"
              stroke-linecap="round"
              :filter="`url(#${uid}-soft)`"
            />
          </g>
        </g>
      </svg>
    </div>
  </div>
</template>
