<script setup lang="ts">
import { useId } from 'vue'

const uid = useId()

// The ribbon continues public/hero-background.png (1774 x 887) in the same units.
// Both curves start where they leave the picture and end one repeat lower at the
// same spot and angle, so they can be chained into one smooth line.
// Colours are sampled from the picture's bottom edge.
type Segment = [number, number, number, number, number, number]

const REPEAT_HEIGHT = 1774
// Long enough for the mobile layout; the rest is cut off
const REPEATS = 7
const HEIGHT = REPEAT_HEIGHT * REPEATS

const chain = (startX: number, segments: Segment[]) =>
  `M${startX} 0 ` +
  Array.from({ length: REPEATS }, (_, i) => {
    const offset = i * REPEAT_HEIGHT
    return segments
      .map(([x1, y1, x2, y2, x, y]) =>
        `C${x1} ${y1 + offset} ${x2} ${y2 + offset} ${x} ${y + offset}`)
      .join(' ')
  }).join(' ')

const innerCurve = chain(370, [
  [180, 100, 60, 230, 60, 420],
  [60, 760, 880, 820, 900, 1180],
  [912, 1396, 617, 1644, 370, 1774],
])
const outerCurve = chain(661, [
  [481, 108, 330, 260, 330, 450],
  [330, 800, 1150, 800, 1170, 1180],
  [1182, 1408, 901, 1630, 661, 1774],
])
</script>

<template>
  <!-- --picture is the height of the hero section -->
  <div
    class="absolute inset-x-0 top-0 -bottom-px -z-10 overflow-hidden
           [--picture:1064px] lg:[--picture:920px]"
    aria-hidden="true"
  >
    <div
      class="h-(--picture) bg-cover bg-bottom bg-no-repeat"
      style="background-image: url('/hero-background.png')"
    ></div>

    <!-- Same size and centring as the picture above; 2px wider so no seam shows at the screen edge -->
    <svg
      :viewBox="`0 0 1774 ${HEIGHT}`"
      class="relative left-1/2 block w-[max(100%+2px,var(--picture)*2)] max-w-none -translate-x-1/2"
    >
      <defs>
        <linearGradient :id="`${uid}-dark`" gradientUnits="userSpaceOnUse" x1="0" x2="1774" y1="0" y2="0">
          <stop offset="0.373" stop-color="#779fd9" />
          <stop offset="0.406" stop-color="#618dc9" />
          <stop offset="0.451" stop-color="#4471ac" />
          <stop offset="0.507" stop-color="#2c5289" />
          <stop offset="0.564" stop-color="#17315b" />
          <stop offset="0.62" stop-color="#102345" />
          <stop offset="0.676" stop-color="#0b1a36" />
          <stop offset="1" stop-color="#0a1833" />
        </linearGradient>
        <linearGradient :id="`${uid}-ribbon`" gradientUnits="userSpaceOnUse" x1="0" x2="1774" y1="0" y2="0">
          <stop offset="0.21" stop-color="#cbe0fc" />
          <stop offset="0.282" stop-color="#d6e7fd" />
          <stop offset="0.338" stop-color="#bcd8fa" />
          <stop offset="0.372" stop-color="#9cbfed" />
          <stop offset="0.66" stop-color="#6f9fe3" />
        </linearGradient>
        <linearGradient :id="`${uid}-base`" gradientUnits="userSpaceOnUse" x1="0" x2="1774" y1="0" y2="0">
          <stop offset="0.2" stop-color="#8fb7ee" />
          <stop offset="0.6" stop-color="#b3d0f6" />
          <stop offset="1" stop-color="#d3e4fb" />
        </linearGradient>
        <!-- The picture's navy side fades out below the hero, through blue so it doesn't turn grey -->
        <linearGradient :id="`${uid}-blue`" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="1000">
          <stop offset="0" stop-color="#2f66b3" />
          <stop offset="0.45" stop-color="#4f88d6" stop-opacity="0.85" />
          <stop offset="1" stop-color="#8fb7ee" stop-opacity="0" />
        </linearGradient>
        <linearGradient :id="`${uid}-fade`" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="900">
          <stop offset="0" stop-color="#fff" />
          <stop offset="0.3" stop-color="#fff" stop-opacity="0.6" />
          <stop offset="0.7" stop-color="#fff" stop-opacity="0" />
        </linearGradient>
        <mask :id="`${uid}-fade-mask`" maskUnits="userSpaceOnUse" x="0" y="0" width="1774" height="900">
          <rect width="1774" height="900" :fill="`url(#${uid}-fade)`" />
        </mask>
        <linearGradient :id="`${uid}-light`" gradientUnits="userSpaceOnUse" x1="0" x2="1774" y1="0" y2="0">
          <stop offset="0" stop-color="#fcfdfe" />
          <stop offset="0.113" stop-color="#f4f9fe" />
          <stop offset="0.21" stop-color="#ebf3fd" />
          <stop offset="0.52" stop-color="#deebfd" />
        </linearGradient>
      </defs>

      <rect width="1774" :height="HEIGHT" :fill="`url(#${uid}-base)`" />
      <rect width="1774" height="1000" :fill="`url(#${uid}-blue)`" />
      <rect width="1774" height="900" :fill="`url(#${uid}-dark)`" :mask="`url(#${uid}-fade-mask)`" />
      <path :d="`${outerCurve} H0 V0 Z`" :fill="`url(#${uid}-ribbon)`" />
      <path :d="`${innerCurve} H0 V0 Z`" :fill="`url(#${uid}-light)`" />
      <path :d="outerCurve" fill="none" stroke="#cfe3ff" stroke-opacity="0.35" stroke-width="2" />
      <path :d="innerCurve" fill="none" stroke="#fff" stroke-opacity="0.9" stroke-width="3" />
    </svg>

    <!-- Fade into the contact section, through blue so it doesn't turn grey -->
    <div
      class="absolute inset-x-0 bottom-0 h-96
             bg-gradient-to-b from-transparent via-[#5b8fd1] to-[#1b4a86]"
    ></div>
    <div
      class="absolute inset-x-0 bottom-0 h-64
             bg-gradient-to-b from-transparent to-[#071a33]"
    ></div>
  </div>
</template>
