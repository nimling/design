<script lang="ts">
  import PageHero from '@components/PageHero.svelte'
  import TypeSpecTable from '@components/TypeSpecTable.svelte'
  import { titleSpecs, bodySpecs } from '@lib/brandData'
</script>

<PageHero
  title="Typography"
  subtitle="Our type system pairs Titillium Web for headings with Work Sans for body text, balancing authority and readability."
  accent="#6966DA"
/>

<section class="px-6 pb-20">
  <div class="max-w-7xl mx-auto">
    <div class="grid md:grid-cols-2 gap-12 mb-20">
      <div class="bg-light-bg rounded-xl p-8">
        <h3 class="font-title font-semibold text-title-md text-navy mb-2">Titillium Web</h3>
        <p class="font-body text-sm text-navy/50 mb-6">Headings & Display — Semi-Bold 600</p>
        <p class="font-title font-semibold text-5xl text-navy leading-tight mb-4">Aa Bb Cc</p>
        <p class="font-title font-semibold text-xl text-navy/40">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>
          abcdefghijklmnopqrstuvwxyz<br>
          0123456789
        </p>
      </div>

      <div class="bg-light-bg rounded-xl p-8">
        <h3 class="font-title font-semibold text-title-md text-navy mb-2">Work Sans</h3>
        <p class="font-body text-sm text-navy/50 mb-6">Body & UI — Regular 400 / Medium 500 / Semi-Bold 600</p>
        <p class="font-body text-5xl text-navy leading-tight mb-4">Aa Bb Cc</p>
        <p class="font-body text-xl text-navy/40">
          ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>
          abcdefghijklmnopqrstuvwxyz<br>
          0123456789
        </p>
      </div>
    </div>

    <TypeSpecTable title="Title Scale" specs={titleSpecs} />
    <TypeSpecTable title="Body Scale" specs={bodySpecs} />

    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Live Examples</h2>
    <div class="bg-light-bg rounded-xl p-8 mb-12">
      <div class="max-w-2xl space-y-6">
        <div>
          <span class="font-body text-xs text-navy/30 uppercase tracking-wider">Title XL</span>
          <p class="font-title font-semibold text-title-xl text-navy">Building the future of connected devices</p>
        </div>
        <div>
          <span class="font-body text-xs text-navy/30 uppercase tracking-wider">Title L</span>
          <p class="font-title font-semibold text-title-lg text-navy">Device management at scale</p>
        </div>
        <div>
          <span class="font-body text-xs text-navy/30 uppercase tracking-wider">Title M</span>
          <p class="font-title font-semibold text-title-md text-navy">Getting started with the SDK</p>
        </div>
        <div class="pt-4 border-t border-soft-purple">
          <span class="font-body text-xs text-navy/30 uppercase tracking-wider">Body L</span>
          <p class="font-body text-body-lg text-navy/70">
            Nimtech provides enterprise-grade tools for IoT device management,
            enabling teams to deploy, monitor, and update devices at any scale.
          </p>
        </div>
        <div>
          <span class="font-body text-xs text-navy/30 uppercase tracking-wider">Body Base</span>
          <p class="font-body text-body-base text-navy/70">
            Our platform integrates seamlessly with existing infrastructure, supporting
            standard protocols and providing real-time visibility into your fleet.
          </p>
        </div>
      </div>
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Usage Guidelines</h2>
    <div class="bg-light-bg rounded-xl p-8">
      <ul class="space-y-4">
        <li class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-indigo mt-2 shrink-0"></span>
          <span class="font-body text-body-base text-navy/70">Use Titillium Web exclusively for headings and display text — never for body copy</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-indigo mt-2 shrink-0"></span>
          <span class="font-body text-body-base text-navy/70">Work Sans at 400 weight is the default for all body text and UI elements</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-indigo mt-2 shrink-0"></span>
          <span class="font-body text-body-base text-navy/70">Use 500 weight for emphasis within body text and 600 for buttons and navigation</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-indigo mt-2 shrink-0"></span>
          <span class="font-body text-body-base text-navy/70">Maintain 24px line height as the baseline for readable content</span>
        </li>
        <li class="flex items-start gap-3">
          <span class="w-1.5 h-1.5 rounded-full bg-indigo mt-2 shrink-0"></span>
          <span class="font-body text-body-base text-navy/70">Load fonts from Google Fonts with display=swap for optimal performance</span>
        </li>
      </ul>
    </div>
  </div>
</section>
