<script lang="ts">
  import PageHero from '@components/PageHero.svelte'
  import { graphics } from '@lib/brandData'
</script>

<PageHero
  title="Graphics"
  subtitle="Downloadable images, illustrations, and brand graphics for presentations, marketing, and digital use."
  accent="#FE947C"
/>

<section class="px-6 pb-20">
  <div class="max-w-7xl mx-auto">
    {#if graphics.length > 0}
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {#each graphics as graphic}
          <div class="rounded-xl overflow-hidden border border-soft-purple dark:border-bluegray-700">
            <div class="bg-soft-purple dark:bg-bluegray-700 flex items-center justify-center p-8">
              {#if graphic.preview.endsWith('.mp4')}
                <video src={graphic.preview} class="max-h-40 w-auto" autoplay loop muted playsinline></video>
              {:else}
                <img src={graphic.preview} alt={graphic.label} class="max-h-40 w-auto" />
              {/if}
            </div>
            <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3">
              <p class="font-body font-medium text-sm text-navy dark:text-white">{graphic.label}</p>
              <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1 mb-3">{graphic.description}</p>
              <div class="flex flex-wrap gap-2">
                {#each graphic.formats as format}
                  <a
                    href={format.href}
                    download
                    onclick={(e: MouseEvent) => e.stopPropagation()}
                    class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {format.label}
                  </a>
                {/each}
              </div>
            </div>
          </div>
        {/each}
      </div>
    {:else}
      <div class="flex flex-col items-center justify-center py-20">
        <div class="w-16 h-16 rounded-2xl bg-white dark:bg-bluegray-800 flex items-center justify-center mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-navy/20 dark:text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21zM10.5 8.25a1.125 1.125 0 11-2.25 0 1.125 1.125 0 012.25 0z" />
          </svg>
        </div>
        <p class="font-title font-semibold text-title-md text-navy dark:text-white mb-2">No graphics yet</p>
        <p class="font-body text-body-base text-navy/50 dark:text-white/60 text-center max-w-md">
          Brand graphics, illustrations, and downloadable assets will appear here once they're added.
        </p>
      </div>
    {/if}
  </div>
</section>
