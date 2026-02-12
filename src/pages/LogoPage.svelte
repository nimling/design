<script lang="ts">
  import PageHero from '@components/PageHero.svelte'
  import LogoShowcase from '@components/LogoShowcase.svelte'
  import { logoGuidelines } from '@lib/brandData'
</script>

<PageHero
  title="Logo"
  subtitle="Our logo is the cornerstone of the Nimtech brand. Use it consistently across all applications."
  accent="#6966DA"
/>

<section class="px-6 pb-20">
  <div class="max-w-7xl mx-auto">
    <h2 class="font-title font-semibold text-title-lg text-navy mb-8">Digital Usage</h2>
    <div class="grid md:grid-cols-2 gap-8 mb-20">
      <LogoShowcase variant="dark" label="Primary — Dark Background" />
      <LogoShowcase variant="light" label="Primary — Light Background" />
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-8">Icon Only</h2>
    <div class="grid md:grid-cols-2 gap-8 mb-20">
      <div class="rounded-xl overflow-hidden">
        <div class="bg-navy flex items-center justify-center p-12">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" class="h-16 w-auto">
            <path stroke="#ffffff" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
            <path fill="#ffffff" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
            <path stroke="#ffffff" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
            <circle cx="479.5" cy="2856.5" r="479.5" fill="#ffffff"/>
          </svg>
        </div>
        <div class="bg-white border border-soft-purple border-t-0 rounded-b-xl px-4 py-3">
          <p class="font-body font-medium text-sm text-navy">Icon — Dark Background</p>
          <p class="font-body text-xs text-navy/50 mt-1">For favicons, app icons, and compact spaces</p>
        </div>
      </div>

      <div class="rounded-xl overflow-hidden">
        <div class="bg-light-bg flex items-center justify-center p-12">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" class="h-16 w-auto">
            <path stroke="#131322" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
            <path fill="#131322" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
            <path stroke="#131322" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
            <circle cx="479.5" cy="2856.5" r="479.5" fill="#131322"/>
          </svg>
        </div>
        <div class="bg-white border border-soft-purple border-t-0 rounded-b-xl px-4 py-3">
          <p class="font-body font-medium text-sm text-navy">Icon — Light Background</p>
          <p class="font-body text-xs text-navy/50 mt-1">For favicons, app icons, and compact spaces</p>
        </div>
      </div>
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-8">Filled Mark</h2>
    <div class="grid md:grid-cols-2 gap-8 mb-20">
      <div class="rounded-xl overflow-hidden">
        <div class="bg-light-bg flex items-center justify-center p-12">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 497.28 390" class="h-16 w-auto">
            <path fill="#131322" d="M497.21 0.01H282.92V207.3L91.3 15.67c-20.87-20.87-54.73-20.87-75.6 0-20.87 20.87-20.87 54.74 0 75.61l282.92 282.93c20.87 20.87 54.73 20.87 75.6 0 10.43-10.43 15.66-24.14 15.66-38V106.96h107.33Z"/>
            <path fill="#131322" d="M53.53 282.87c29.55 0 53.52 23.97 53.52 53.52 0 14.28-5.64 27.99-15.7 38.05-10.06 10.06-23.77 15.7-38.05 15.7-29.55 0-53.52-23.97-53.52-53.52 0-29.55 23.97-53.52 53.52-53.52 14.28 0 27.99 5.64 38.05 15.7 0-0.01-10.06-15.93-38.05-15.93z"/>
          </svg>
        </div>
        <div class="bg-white border border-soft-purple border-t-0 rounded-b-xl px-4 py-3">
          <p class="font-body font-medium text-sm text-navy">Filled Mark — Light Background</p>
          <p class="font-body text-xs text-navy/50 mt-1">Alternate filled version for print and solid applications</p>
        </div>
      </div>

      <div class="rounded-xl overflow-hidden">
        <div class="bg-navy flex items-center justify-center p-12">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 497.28 390" class="h-16 w-auto">
            <path fill="#ffffff" d="M497.21 0.01H282.92V207.3L91.3 15.67c-20.87-20.87-54.73-20.87-75.6 0-20.87 20.87-20.87 54.74 0 75.61l282.92 282.93c20.87 20.87 54.73 20.87 75.6 0 10.43-10.43 15.66-24.14 15.66-38V106.96h107.33Z"/>
            <path fill="#ffffff" d="M53.53 282.87c29.55 0 53.52 23.97 53.52 53.52 0 14.28-5.64 27.99-15.7 38.05-10.06 10.06-23.77 15.7-38.05 15.7-29.55 0-53.52-23.97-53.52-53.52 0-29.55 23.97-53.52 53.52-53.52 14.28 0 27.99 5.64 38.05 15.7 0-0.01-10.06-15.93-38.05-15.93z"/>
          </svg>
        </div>
        <div class="bg-white border border-soft-purple border-t-0 rounded-b-xl px-4 py-3">
          <p class="font-body font-medium text-sm text-navy">Filled Mark — Dark Background</p>
          <p class="font-body text-xs text-navy/50 mt-1">Alternate filled version for print and solid applications</p>
        </div>
      </div>
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Usage Guidelines</h2>
    <div class="bg-light-bg rounded-xl p-8">
      <ul class="space-y-4">
        {#each logoGuidelines as guideline}
          <li class="flex items-start gap-3">
            <span class="w-1.5 h-1.5 rounded-full bg-coral mt-2 shrink-0"></span>
            <span class="font-body text-body-base text-navy/70">{guideline}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
