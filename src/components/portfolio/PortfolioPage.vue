<script setup lang="ts">
import { portfolio } from '../../data/portfolio'
import ContactSection from '../ai/ContactSection.vue'
import FooterSection from '../layout/FooterSection.vue'
import Navbar from './Navbar.vue'
import HeroSection from './HeroSection.vue'
import PageBackground from './PageBackground.vue'
import SectionHeading from './SectionHeading.vue'
import CheckIcon from './CheckIcon.vue'
import { vReveal } from '../../directives/reveal'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const skillGroups = computed(() => [
  {
    title: t('skills.categories.frontend'),
    skills: portfolio.skills.frontend,
  },
  {
    title: t('skills.categories.stateManagement'),
    skills: portfolio.skills.stateManagement,
  },
  {
    title: t('skills.categories.backend'),
    skills: portfolio.skills.backend,
  },
  {
    title: t('skills.categories.platforms'),
    skills: portfolio.skills.platforms,
  },
  {
    title: t('skills.categories.database'),
    skills: portfolio.skills.database,
  },
  {
    title: t('skills.categories.devOps'),
    skills: portfolio.skills.devOps,
  },
  {
    title: t('skills.categories.engineering'),
    skills: portfolio.skills.engineering.map((skill) =>
      locale.value === 'no'
        ? t(`skills.engineering.${skill}`)
        : skill
    ),
  },
])

const { locale, t, tm } = useI18n()

const translatedExperience = computed(() => {
  const norwegianJobs =
    locale.value === 'no'
      ? (tm('experience.jobs') as Array<{
          role: string
          location: string
          period: string
          description: string
          highlights: string[]
        }>)
      : []

  return portfolio.experience.map((job, index) => {
    const translatedJob = norwegianJobs[index]

    return {
      ...job,
      role: translatedJob?.role ?? job.role,
      location: translatedJob?.location ?? job.location,
      period: translatedJob?.period ?? job.period,
      description: translatedJob?.description ?? job.description,
      highlights: translatedJob?.highlights ?? job.highlights,
    }
  })
});

const translatedProjects = computed(() => {
  const norwegianProjects =
    locale.value === 'no'
      ? (tm('projects.items') as Array<{
          location: string
          duration: string
          description: string
          highlights: string[]
        }>)
      : []

  return portfolio.projects.map((project, index) => {
    const translatedProject = norwegianProjects[index]

    return {
      ...project,
      location: translatedProject?.location ?? project.location,
      duration: translatedProject?.duration ?? project.duration,
      description: translatedProject?.description ?? project.description,
      highlights: translatedProject?.highlights ?? project.highlights,
    }
  })
});

const translatedEducation = computed(() => {
  const norwegianDegrees =
    locale.value === 'no'
      ? (tm('education.degrees') as string[])
      : []

  return portfolio.education.map((item, index) => ({
    ...item,
    degree: norwegianDegrees[index] ?? item.degree,
  }))
});

const translatedCertifications = computed(() => {
  const norwegianNames =
    locale.value === 'no'
      ? (tm('certifications.names') as string[])
      : []

  return portfolio.certifications.map((item, index) => ({
    ...item,
    name: norwegianNames[index] ?? item.name,
  }))
});

// Texts are in the locale files under "facts"
const facts = ['experience', 'farms', 'fullStack', 'ai']

// Same order as portfolio.projects
const projectImages = [
  '/projects/fish-farm-portfolio.png',
  '/projects/socioon-portfolio.png',
]

// Badge text and colour per technology. Anything not listed gets a blue check mark.
const skillBadges: Record<string, [string, string]> = {
  'Vue.js': ['V', '#42d392'],
  TypeScript: ['TS', '#4d9fff'],
  JavaScript: ['JS', '#f7df1e'],
  HTML: ['H', '#ff8157'],
  CSS: ['C', '#5aaeff'],
  'Tailwind CSS': ['TW', '#38bdf8'],
  React: ['R', '#61dafb'],
  Angular: ['A', '#ff6b88'],
  Pinia: ['P', '#ffd859'],
  Vuex: ['VX', '#42d392'],
  'REST APIs': ['{ }', '#b39dff'],
  'Node.js': ['N', '#83cd70'],
  '.NET (Basic)': ['.N', '#a98bff'],
  WordPress: ['W', '#62bbe3'],
  HubSpot: ['HS', '#ff8f6b'],
  PostgreSQL: ['PG', '#7db4e6'],
  'SQL Server (Basic)': ['SQ', '#f58a8c'],
  Git: ['G', '#ff7d5c'],
  GitHub: ['GH', '#e6edf7'],
  Docker: ['D', '#4aa8ff'],
  'CI/CD': ['CI', '#3ddba4'],
  'Microsoft Azure (Basic)': ['AZ', '#45adff'],
}

const skillBadge = (skill: string) => {
  const [text, color] = skillBadges[skill] ?? ['✓', '#93c5fd']
  return { text, color }
}

// Same order as skillGroups
const skillIcons = [
  'm8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  'm12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5',
  'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
  'M4 4h16v16H4zM4 9h16M9 9v11',
  'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  'M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10.500a3.800 3.800 0 0 1-.5 7.500H7Z',
  'M9 11l3 3 8-8M20 12v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10',
]
</script>

<template>
  <div class="bg-white text-slate-900">
        <Navbar />
    <div class="relative isolate">
      <PageBackground />

      <!-- HERO -->
      <HeroSection />
    <!-- EXPERIENCE -->
    <section id="experience" class="px-0 lg:px-6 py-6 lg:py-8">
      <div class="mx-auto site-content site-container">
        <div class="section-panel">
          <SectionHeading :label="t('experience.label')" :heading="t('experience.heading')" />

          <!-- Key facts -->
          <dl class="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            <div
              v-for="fact in facts"
              :key="fact"
              v-reveal
              class="glass-card flex flex-col-reverse justify-end p-4 max-[359px]:p-3 md:p-6"
            >
              <dt class="mt-1 text-sm leading-5 text-slate-300 max-[359px]:text-[13px]">
                {{ t(`facts.${fact}.label`) }}
              </dt>
              <dd class="gradient-text pb-1 text-2xl font-bold max-[359px]:text-xl md:text-4xl lg:text-3xl xl:text-4xl">
                {{ t(`facts.${fact}.value`) }}
              </dd>
            </div>
          </dl>

          <!-- Timeline -->
          <div
            class="relative mt-10 space-y-6 md:space-y-8 md:pl-10
                   md:before:absolute md:before:bottom-4 md:before:left-[7px] md:before:top-4 md:before:w-0.5
                   md:before:bg-gradient-to-b md:before:from-blue-400 md:before:via-blue-500/50 md:before:to-transparent"
          >
            <article
              v-for="job in translatedExperience"
              :key="job.company"
              v-reveal
              class="glass-card relative p-5 md:p-8"
            >
              <span
                class="absolute -left-10 top-9 hidden h-4 w-4 rounded-full border-[3px] border-[#0a1f3d]
                       bg-blue-400 shadow-[0_0_0_2px_rgba(96,165,250,0.6),0_0_18px_rgba(59,130,246,0.9)] md:block"
              ></span>

              <div class="flex flex-col items-start justify-between gap-3 md:flex-row">
                <div>
                  <h3 class="text-xl font-semibold text-white md:text-2xl">
                    {{ job.role }}
                  </h3>
                  <p class="mt-1 text-blue-300">
                    {{ job.company }} · {{ job.location }}
                  </p>
                </div>

                <p
                  class="shrink-0 rounded-full border border-blue-400/30 bg-blue-500/10
                         px-3 py-1 text-sm text-blue-200"
                >
                  {{ job.period }}
                </p>
              </div>

              <p class="mt-5 max-w-5xl leading-7 text-slate-300">
                {{ job.description }}
              </p>

              <ul v-if="job.highlights?.length" class="mt-6 grid gap-x-8 gap-y-4 lg:grid-cols-2">
                <li v-for="highlight in job.highlights" :key="highlight" class="flex gap-3">
                  <CheckIcon />
                  <span class="leading-7 text-slate-300">{{ highlight }}</span>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>


    <!-- FEATURED PROJECTS -->
    <section id="projects" class="px-0 lg:px-6 py-6 lg:py-8">
      <div class="mx-auto site-content site-container">
        <div class="section-panel">
          <SectionHeading :label="t('projects.label')" :heading="t('projects.heading')" />

          <article
            v-for="(project, index) in translatedProjects"
            :key="project.name"
            v-reveal
            class="glass-card group mt-8 p-5 md:p-8"
          >
            <div class="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div class="min-w-0" :class="{ 'lg:order-2': index % 2 === 1 }">
                <p class="text-sm font-medium text-blue-300">
                  <span class="mr-2 font-bold text-blue-400">0{{ index + 1 }}</span>
                  {{ project.location }} · {{ project.duration }}
                </p>

                <h3 class="mt-3 text-2xl font-semibold text-white">
                  {{ project.name }}
                </h3>

                <p class="mt-4 leading-7 text-slate-300">
                  {{ project.description }}
                </p>

                <ul v-if="project.highlights?.length" class="mt-5 space-y-3">
                  <li v-for="highlight in project.highlights" :key="highlight" class="flex gap-3">
                    <CheckIcon />
                    <span class="leading-7 text-slate-300">{{ highlight }}</span>
                  </li>
                </ul>

                <div class="mt-6 flex flex-wrap gap-2">
                  <span v-for="technology in project.technologies" :key="technology" class="tech-chip">
                    {{ technology }}
                  </span>
                </div>
              </div>

              <a
                v-if="projectImages[index]"
                :href="projectImages[index]"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`View ${project.name} screenshot`"
                class="block min-w-0 overflow-hidden rounded-2xl border border-blue-300/20
                       bg-gradient-to-br from-blue-300/25 to-blue-600/10 p-2
                       shadow-[0_20px_60px_rgba(37,99,235,0.25)] md:p-3"
              >
                <img
                  :src="projectImages[index]"
                  :alt="`${project.name} application screenshot`"
                  loading="lazy"
                  class="aspect-[8/5] w-full rounded-xl object-cover transition-transform duration-500
                         group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </a>

              <!-- The assistant has no screenshot: show a small chat illustration -->
              <div
                v-else
                aria-hidden="true"
                class="min-w-0 space-y-4 rounded-2xl border border-blue-300/20
                       bg-gradient-to-br from-blue-300/25 to-blue-600/10 p-5 text-sm
                       shadow-[0_20px_60px_rgba(37,99,235,0.25)] md:p-8"
              >
                <div class="flex items-center gap-3">
                  <span
                    class="flex h-10 w-10 items-center justify-center rounded-full
                           bg-blue-500 text-lg text-white shadow-[0_0_20px_rgba(59,130,246,0.7)]"
                  >✦</span>
                  <span class="font-semibold text-white">{{ t('ai.title') }}</span>
                </div>
                <p class="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-blue-600 px-4 py-3 text-white">
                  {{ t('ai.suggestedQuestions.jobMatch') }}
                </p>
                <div class="flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-[#0a1f3d] px-4 py-4">
                  <span
                    v-for="dot in 3"
                    :key="dot"
                    class="h-2 w-2 animate-pulse rounded-full bg-blue-300 motion-reduce:animate-none"
                    :style="{ animationDelay: `${dot * 200}ms` }"
                  ></span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>


    <!-- SKILLS -->
    <section id="skills" class="px-0 lg:px-6 py-6 lg:py-8">
      <div class="mx-auto site-content site-container">
        <div class="section-panel">
          <SectionHeading :label="t('skills.label')" :heading="t('skills.heading')" />

          <div class="mt-10 grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
            <div
              v-for="(group, index) in skillGroups"
              :key="index"
              v-reveal
              class="glass-card p-5 md:p-6"
              :class="{
                'md:col-span-2': index === 0,
                'lg:col-span-2': index === skillGroups.length - 1,
              }"
            >
              <div class="flex items-center gap-3">
                <span class="icon-tile">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path :d="skillIcons[index]" />
                  </svg>
                </span>
                <h3 class="font-semibold text-white">
                  {{ group.title }}
                </h3>
              </div>

              <div class="mt-5 flex flex-wrap gap-2.5 md:gap-3">
                <span
                  v-for="(skill, position) in group.skills"
                  :key="skill"
                  class="skill-chip"
                  :style="{ '--skill': skillBadge(skill).color, '--position': position }"
                >
                  <span class="skill-badge" aria-hidden="true">{{ skillBadge(skill).text }}</span>
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- EDUCATION & CERTIFICATIONS -->
    <section id="education" class="px-0 lg:px-6 pt-6 pb-24 lg:pt-8 lg:pb-32">
      <div class="mx-auto site-content site-container">
        <!-- Three equal cards in a row: one for education, two for certifications -->
        <div class="section-panel grid gap-x-5 gap-y-12 lg:grid-cols-3">
          <div class="flex flex-col">
            <SectionHeading :label="t('education.label')" :heading="t('education.heading')" />

            <div
              v-for="education in translatedEducation"
              :key="education.institution"
              v-reveal
              class="glass-card mt-8 flex-1 p-5 md:p-6"
            >
              <div class="flex items-center justify-between gap-3">
                <span class="icon-tile">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
                    <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5M22 9v6" />
                  </svg>
                </span>
                <span class="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-200">
                  {{ education.period }}
                </span>
              </div>
              <h3 class="mt-5 text-lg font-semibold leading-7 text-white">{{ education.degree }}</h3>
              <p class="mt-1 leading-7 text-slate-300">{{ education.institution }}</p>
            </div>
          </div>

          <div class="flex flex-col lg:col-span-2">
            <SectionHeading :label="t('certifications.label')" :heading="t('certifications.heading')" />

            <div class="mt-8 grid flex-1 gap-5 md:grid-cols-2">
              <div
                v-for="(certificate, index) in translatedCertifications"
                :key="index"
                v-reveal
                class="glass-card p-5 md:p-6"
              >
                <div class="flex items-center justify-between gap-3">
                  <span class="icon-tile">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
                      <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm-3.5-1.2L7 22l5-3 5 3-1.5-8.2" />
                    </svg>
                  </span>
                  <span class="rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-sm text-blue-200">
                    {{ certificate.year }}
                  </span>
                </div>
                <h3 class="mt-5 text-lg font-semibold leading-7 text-white">{{ certificate.name }}</h3>
                <p class="mt-1 leading-7 text-slate-300">{{ certificate.organization }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>


    <!-- AI PLACEHOLDER -->
    <section id="contact">
      <ContactSection />
    </section>


    <!-- FOOTER -->
    <FooterSection />

  </div>
</template>