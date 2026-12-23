<script setup lang="ts">
import { computed, ref } from 'vue'
import { portfolio } from '../../data/portfolio'
import AICareerAssistant from '../ai/AICareerAssistant.vue'
import AnimatedAvatar from './AnimatedAvatar.vue'
import { useI18n } from 'vue-i18n'

const heroTech = [
  { short: 'V', label: 'Vue.js', color: '#059669' },
  { short: 'R', label: 'React', color: '#0891b2' },
  { short: 'API', label: 'REST API', color: '#2563eb' },
  { short: 'GH', label: 'GitHub', color: '#1e293b' },
  { short: '✦', label: 'AI', color: '#7c3aed' },
]

const { t, locale } = useI18n({ useScope: 'global' })

const nameWords = portfolio.profile.name.split(' ')

// Splits the summary so the key words can be highlighted (odd items are key words)
const summaryParts = computed(() =>
  t('hero.summary').split(/(7\+ years of experience|over 7 års erfaring|Vue\.js|TypeScript|JavaScript)/),
)

const desktopAIRef = ref<{ focusInput: () => void } | null>(null)
const mobileAIRef = ref<{ focusInput: () => void } | null>(null)

const handleAskAI = () => {
  if (window.innerWidth < 1024) {
    document
      .getElementById('ai-assistant')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })

    setTimeout(() => {
      mobileAIRef.value?.focusInput()
    }, 700)

    return
  }

  desktopAIRef.value?.focusInput()
}
</script>
<template>
    <section
            id="top"
            class="relative min-h-[800px] overflow-hidden
                md:pt-[120px] pt-[140px] pb-10 lg:pb-0"
        >
        <div
            class="site-container site-content relative grid md:min-h-[800px]
                    grid-cols-1 lg:grid-cols-[52%_13%_35%]"
            >
            <!-- MOBILE AVATAR -->
            <div class="flex justify-center lg:hidden">
                <AnimatedAvatar img-class="h-[260px] w-auto object-contain sm:h-[320px]" />
            </div>
            <!-- LEFT: PROFILE -->
            <div class="relative z-20 flex items-center">
                <div class="mx-auto w-full max-w-[650px] lg:mx-0 lg:w-[calc(100%-2.75rem)]">

                <p class="hero-pop mb-4 flex justify-center lg:justify-start">
                    <span class="hero-pill text-base">
                    <span class="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.9)]"></span>
                    {{ t('hero.greeting') }}
                    </span>
                </p>

                <h1
                    class="hero-name text-[2.6rem] font-bold leading-[1.15] text-center lg:text-left tracking-tight
                        sm:text-6xl lg:text-[3.5rem] xl:text-[4.75rem]"
                >
                    <template v-for="(word, index) in nameWords" :key="word">
                    <span class="hero-word" :style="{ '--delay': `${150 + index * 160}ms` }">{{ word }}</span>{{ ' ' }}
                    </template>
                </h1>

                <div class="hero-pop mt-2 flex items-center justify-center gap-3 md:mt-3 lg:justify-start" style="--delay: 650ms">
                    <span class="hidden h-1 w-10 rounded-full bg-gradient-to-r from-blue-600 to-sky-400 lg:block"></span>
                    <span class="hero-title text-center text-2xl font-bold lg:text-left xl:text-[2rem]">
                    {{ t('hero.title') }}
                    </span>
                </div>

                <p style="--delay: 1300ms" class="hero-pop mx-auto mt-4 max-w-[540px] text-center text-base leading-7 text-[#0c1830] lg:mx-0 lg:max-w-none lg:text-slate-700 md:mt-6 lg:text-left xl:text-[1.0625rem]">
                    <template v-for="(part, index) in summaryParts" :key="index">
                    <strong v-if="index % 2" class="hero-key">{{ part }}</strong>
                    <template v-else>{{ part }}</template>
                    </template>
                </p>

                <!-- Location and CV -->
                <div class="hero-pop mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start" style="--delay: 1450ms">
                <span class="hero-pill">
                    <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    class="h-[18px] w-[18px]"
                    aria-hidden="true"
                    >
                    <path
                        d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                    />
                    <circle cx="12" cy="10" r="3" />
                    </svg>

                    {{ portfolio.profile.location }}
                </span>

                <a
                    :href="locale === 'no'
                    ? '/AsadurRehman_CV_NO.pdf'
                    : '/AsadurRehman_CV_EN.pdf'"
                    :download="locale === 'no'
                    ? 'AsadurRehman_CV_NO.pdf'
                    : 'AsadurRehman_CV_EN.pdf'"
                    class="hero-pill transition-colors hover:border-blue-500 hover:text-blue-700"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <path d="m7 10 5 5 5-5" />
                        <path d="M12 15V3" />
                    </svg>
                    {{ t('hero.downloadCV') }}
                </a>
                </div>

                <!-- Buttons -->
                <div class="hero-pop mt-6 grid grid-cols-2 gap-3 xl:grid-cols-3" style="--delay: 1600ms">

                    <!-- LinkedIn -->
                    <a
                    href="https://www.linkedin.com/in/asad-rehman-dev/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex md:h-14 h-10 w-full items-center justify-center gap-2.5
                            rounded-xl border border-[#071a33] bg-gradient-to-br from-[#143d70] to-[#071a33]
                            px-4 font-semibold text-white
                            shadow-[0_6px_18px_rgba(7,26,51,0.18)]
                            transition-all duration-200
                            hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(7,26,51,0.35)]"
                    >
                    <svg
                        class="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                    >
                        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.32 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.1 20.45H3.54V9H7.1v11.45z"/>
                    </svg>

                    LinkedIn
                    </a>

                    <!-- Contact -->
                    <a
                    href="#contact"
                    class="inline-flex md:h-14 h-10 w-full items-center justify-center gap-2.5
                            rounded-xl border border-blue-300 bg-white
                            px-2 whitespace-nowrap font-semibold text-[#071a33]
                            shadow-[0_6px_18px_rgba(7,26,51,0.12)]
                            transition-all duration-200
                            hover:-translate-y-0.5 hover:border-blue-500 hover:bg-white"
                    >
                    <svg
                        class="h-5 w-5 shrink-0 max-[359px]:hidden"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        aria-hidden="true"
                    >
                        <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M3 6.75A2.25 2.25 0 0 1 5.25 4.5h13.5A2.25 2.25 0 0 1 21 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 17.25V6.75Z"
                        />
                        <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m3.75 6 7.05 5.29a2 2 0 0 0 2.4 0L20.25 6"
                        />
                    </svg>

                    {{ t('hero.contact') }}
                    </a>

                    <!-- Ask My AI -->
                    <button
                    type="button"
                    @click="handleAskAI"
                    aria-label="Ask AI button"
                    class="col-span-2 xl:col-span-1 inline-flex md:h-14 h-10 w-full items-center
                            justify-center gap-2.5 rounded-xl
                            border border-blue-500 bg-gradient-to-br from-blue-500 to-blue-700
                            px-4 font-semibold text-white
                            shadow-[0_8px_24px_rgba(37,99,235,0.4)]
                            transition-all duration-200
                            hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(37,99,235,0.55)]"
                    >
                    <span class="text-lg">✦</span>
                    {{ t('hero.askAI') }}
                    </button>

                </div>

                <!-- Tech -->
                <div class="mt-7 hidden flex-wrap gap-2 border-t border-blue-900/10 pt-6 lg:flex">
                    <span
                    v-for="(tech, index) in heroTech"
                    :key="tech.label"
                    class="skill-chip hero-chip hero-pop"
                    :style="{ '--skill': tech.color, '--delay': `${1800 + index * 90}ms` }"
                    >
                    <span class="skill-badge" aria-hidden="true">{{ tech.short }}</span>
                    {{ tech.label }}
                    </span>
                </div>

                </div>
            </div>


            <!-- CENTER: AVATAR -->
            <div class="relative z-10 hidden lg:block">

                <AnimatedAvatar
                class="absolute bottom-0 left-1/2 -translate-x-1/2"
                img-class="max-h-[685px] w-auto max-w-none object-contain"
                />

            </div>


            <!-- RIGHT: AI -->
            <div
                id="ai-assistant-desktop"
                class="relative z-20 hidden items-center pl-6 lg:flex"
            >
                <div class="w-full">
                <AICareerAssistant ref="desktopAIRef" />
                </div>
            </div>

            </div>
        </section>
        <!-- Mobile: AI -->
      <section
        id="ai-assistant"
        class="py-6 lg:hidden"
      >
        <div class="site-container site-content">
          <div class="section-panel">

          <div class="mb-8 text-center">
            <p class="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">
              {{ t('hero.aiLabel') }}
            </p>

            <h2 class="text-3xl font-bold text-white">
              {{ t('hero.aiHeading') }}
            </h2>

            <p class="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-300">
              {{ t('hero.aiDescription') }}
            </p>
          </div>

          <AICareerAssistant ref="mobileAIRef" />

          </div>
        </div>
      </section>
</template>