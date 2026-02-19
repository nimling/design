<script lang="ts">
  import PageHero from '@components/PageHero.svelte'
</script>

<PageHero
  title="Nimtech Design System"
  subtitle="A comprehensive guide to our brand identity, visual language, and design principles."
  accent="#FE947C"
/>

<section class="px-6 pb-20">
  <div class="max-w-7xl mx-auto">
    <div class="grid md:grid-cols-2 gap-12 mb-20">
      <div>
        <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white mb-4">Brand Overview</h2>
        <p class="font-body text-body-base text-navy/60 dark:text-white/75 mb-4">
          Nimtech's visual identity blends technical precision with warm, approachable aesthetics.
          Our palette pairs deep navy foundations with vibrant coral accents, creating a distinctive
          look that stands out in the technology space.
        </p>
        <p class="font-body text-body-base text-navy/60 dark:text-white/75">
          Every element — from typography to color usage — is designed to communicate trust,
          innovation, and clarity across all touchpoints.
        </p>
      </div>
      <div class="flex items-center justify-center">
        <div class="bg-navy dark:bg-bluegray-800 rounded-2xl p-10 w-full flex items-center justify-center">
          <div class="flex items-center gap-5">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" class="h-14 w-auto">
              <path stroke="#ffffff" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
              <path fill="#ffffff" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
              <path stroke="#ffffff" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
              <circle cx="479.5" cy="2856.5" r="479.5" fill="#ffffff"/>
            </svg>
            <span class="font-title font-semibold text-white text-3xl tracking-wide">nimtech</span>
          </div>
        </div>
      </div>
    </div>

    <div class="grid md:grid-cols-3 gap-8 mb-20">
      <a href="/logo" class="group block bg-light-bg dark:bg-bluegray-800 rounded-xl p-8 transition-all hover:shadow-lg hover:-translate-y-1">
        <div class="w-10 h-10 rounded-lg bg-coral/20 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 class="font-title font-semibold text-title-md text-navy dark:text-white mb-2">Logo</h3>
        <p class="font-body text-sm text-navy/50 dark:text-white/60">Usage guidelines, clear space, and minimum sizes for digital and print.</p>
      </a>

      <a href="/colors" class="group block bg-light-bg dark:bg-bluegray-800 rounded-xl p-8 transition-all hover:shadow-lg hover:-translate-y-1">
        <div class="w-10 h-10 rounded-lg bg-indigo/20 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-indigo" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
          </svg>
        </div>
        <h3 class="font-title font-semibold text-title-md text-navy dark:text-white mb-2">Colors</h3>
        <p class="font-body text-sm text-navy/50 dark:text-white/60">Primary, secondary, and neutral palettes with accessibility guidelines.</p>
      </a>

      <a href="/typography" class="group block bg-light-bg dark:bg-bluegray-800 rounded-xl p-8 transition-all hover:shadow-lg hover:-translate-y-1">
        <div class="w-10 h-10 rounded-lg bg-navy/10 dark:bg-white/10 flex items-center justify-center mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-navy dark:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h8m-8 6h16" />
          </svg>
        </div>
        <h3 class="font-title font-semibold text-title-md text-navy dark:text-white mb-2">Typography</h3>
        <p class="font-body text-sm text-navy/50 dark:text-white/60">Type scale, font families, and weight specifications for all contexts.</p>
      </a>
    </div>

    <div class="bg-navy dark:bg-bluegray-800 rounded-2xl p-8 md:p-12">
      <div class="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
        <div class="flex-1">
          <h2 class="font-title font-semibold text-title-lg text-white mb-3">Design Principles</h2>
          <p class="font-body text-body-base text-white/60">
            Our design decisions are guided by clarity, consistency, and purpose.
            Every element serves a function and contributes to a cohesive experience.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <span class="px-4 py-2 rounded-full bg-coral/20 text-coral font-body text-sm font-medium">Clarity</span>
          <span class="px-4 py-2 rounded-full bg-indigo/20 text-indigo font-body text-sm font-medium">Consistency</span>
          <span class="px-4 py-2 rounded-full bg-white/10 text-white font-body text-sm font-medium">Purpose</span>
        </div>
      </div>
    </div>
  </div>
</section>
