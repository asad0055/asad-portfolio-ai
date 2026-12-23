<script setup lang="ts">
defineProps<{
  label: string
  heading: string
}>()
</script>

<template>
  <div>
    <p
      class="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10
             px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,1)]"></span>
      {{ label }}
    </p>
    <h2 class="gradient-text mt-4 w-fit pb-1 text-3xl font-bold md:text-4xl">
      {{ heading }}
    </h2>
  </div>
</template>
