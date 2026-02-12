<script lang="ts">
  import PageHero from '@components/PageHero.svelte'
  import ColorSwatch from '@components/ColorSwatch.svelte'
  import { primaryColors, secondaryColors, neutralColors, contrastGuidelines } from '@lib/brandData'
</script>

<PageHero
  title="Colors"
  subtitle="Our color palette balances warmth and depth, creating a distinctive and accessible visual identity."
  accent="#FE947C"
/>

<section class="px-6 pb-20">
  <div class="max-w-7xl mx-auto">
    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Primary</h2>
    <p class="font-body text-body-base text-navy/60 mb-8 max-w-2xl">
      Coral and peach are our signature accent colors. Use them sparingly for maximum impact — buttons,
      highlights, and key interactive elements.
    </p>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
      {#each primaryColors as color}
        <ColorSwatch {color} />
      {/each}
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Secondary</h2>
    <p class="font-body text-body-base text-navy/60 mb-8 max-w-2xl">
      Deep navies and indigo form our structural palette. These colors provide depth, grounding,
      and a sense of professionalism across backgrounds and surfaces.
    </p>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
      {#each secondaryColors as color}
        <ColorSwatch {color} />
      {/each}
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Neutrals</h2>
    <p class="font-body text-body-base text-navy/60 mb-8 max-w-2xl">
      Clean whites and soft purples create breathing room. Use these for page backgrounds,
      card surfaces, and subtle UI separators.
    </p>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
      {#each neutralColors as color}
        <ColorSwatch {color} />
      {/each}
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Contrast & Accessibility</h2>
    <p class="font-body text-body-base text-navy/60 mb-8 max-w-2xl">
      All color combinations must meet WCAG 2.1 AA standards at minimum. Key pairings and their
      contrast ratios are listed below.
    </p>
    <div class="overflow-x-auto mb-16">
      <table class="w-full">
        <thead>
          <tr class="border-b border-soft-purple">
            <th class="text-left font-body font-medium text-xs text-navy/40 uppercase tracking-wider pb-3 pr-6">Foreground</th>
            <th class="text-left font-body font-medium text-xs text-navy/40 uppercase tracking-wider pb-3 pr-6">Background</th>
            <th class="text-left font-body font-medium text-xs text-navy/40 uppercase tracking-wider pb-3 pr-6">Preview</th>
            <th class="text-left font-body font-medium text-xs text-navy/40 uppercase tracking-wider pb-3 pr-6">Ratio</th>
            <th class="text-left font-body font-medium text-xs text-navy/40 uppercase tracking-wider pb-3">Level</th>
          </tr>
        </thead>
        <tbody>
          {#each contrastGuidelines as pair}
            <tr class="border-b border-soft-purple/50">
              <td class="py-4 pr-6">
                <div class="flex items-center gap-2">
                  <span class="w-4 h-4 rounded border border-soft-purple" style:background={pair.foreground}></span>
                  <span class="font-mono text-sm text-navy/60">{pair.foreground}</span>
                </div>
              </td>
              <td class="py-4 pr-6">
                <div class="flex items-center gap-2">
                  <span class="w-4 h-4 rounded border border-soft-purple" style:background={pair.background}></span>
                  <span class="font-mono text-sm text-navy/60">{pair.background}</span>
                </div>
              </td>
              <td class="py-4 pr-6">
                <span
                  class="px-3 py-1 rounded text-sm font-body font-medium"
                  style:color={pair.foreground}
                  style:background={pair.background}
                >
                  Sample
                </span>
              </td>
              <td class="py-4 pr-6">
                <span class="font-mono text-sm text-navy">{pair.ratio}</span>
              </td>
              <td class="py-4">
                <span
                  class="px-2 py-1 rounded text-xs font-body font-medium"
                  class:bg-green-100={pair.level === 'AAA'}
                  class:text-green-800={pair.level === 'AAA'}
                  class:bg-blue-100={pair.level === 'AA'}
                  class:text-blue-800={pair.level === 'AA'}
                >
                  {pair.level}
                </span>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy mb-6">Usage Guidelines</h2>
    <div class="grid md:grid-cols-2 gap-8">
      <div class="bg-light-bg rounded-xl p-8">
        <h3 class="font-title font-semibold text-title-md text-navy mb-4 flex items-center gap-2">
          <span class="text-green-600">&#10003;</span> Do
        </h3>
        <ul class="space-y-3">
          <li class="font-body text-sm text-navy/70">Use coral for primary CTAs and key highlights</li>
          <li class="font-body text-sm text-navy/70">Pair navy backgrounds with white or light text</li>
          <li class="font-body text-sm text-navy/70">Use neutrals for large background areas</li>
          <li class="font-body text-sm text-navy/70">Verify contrast ratios meet AA minimum</li>
        </ul>
      </div>
      <div class="bg-light-bg rounded-xl p-8">
        <h3 class="font-title font-semibold text-title-md text-navy mb-4 flex items-center gap-2">
          <span class="text-red-500">&#10005;</span> Don't
        </h3>
        <ul class="space-y-3">
          <li class="font-body text-sm text-navy/70">Use coral for large background areas</li>
          <li class="font-body text-sm text-navy/70">Place light text on peach or coral backgrounds</li>
          <li class="font-body text-sm text-navy/70">Mix multiple accent colors in the same element</li>
          <li class="font-body text-sm text-navy/70">Use colors outside the defined palette</li>
        </ul>
      </div>
    </div>
  </div>
</section>
