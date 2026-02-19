<script lang="ts">
  import PageHero from '@components/PageHero.svelte'
  import LogoShowcase from '@components/LogoShowcase.svelte'
  import LogoDownloadCard from '@components/LogoDownloadCard.svelte'
  import { logoGuidelines, digitalLogos, printLogos } from '@lib/brandData'

  let iconDarkSvg: SVGSVGElement
  let iconLightSvg: SVGSVGElement
  let markLightSvg: SVGSVGElement
  let markDarkSvg: SVGSVGElement

  function triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  function serializeSvg(svgEl: SVGSVGElement): string {
    const clone = svgEl.cloneNode(true) as SVGSVGElement
    clone.removeAttribute('class')
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    return new XMLSerializer().serializeToString(clone)
  }

  function downloadSvg(svgEl: SVGSVGElement, filename: string) {
    const blob = new Blob([serializeSvg(svgEl)], { type: 'image/svg+xml' })
    triggerDownload(blob, filename)
  }

  function downloadPng(svgEl: SVGSVGElement, filename: string) {
    const clone = svgEl.cloneNode(true) as SVGSVGElement
    clone.removeAttribute('class')
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')

    const viewBox = clone.getAttribute('viewBox')!.split(' ').map(Number)
    const aspectRatio = viewBox[2] / viewBox[3]
    const width = 800
    const height = Math.round(width / aspectRatio)
    clone.setAttribute('width', String(width))
    clone.setAttribute('height', String(height))

    const svgString = new XMLSerializer().serializeToString(clone)
    const img = new Image()
    const blob = new Blob([svgString], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)

    img.onload = () => {
      const scale = 2
      const canvas = document.createElement('canvas')
      canvas.width = width * scale
      canvas.height = height * scale
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0, width * scale, height * scale)

      canvas.toBlob((pngBlob) => {
        if (pngBlob) triggerDownload(pngBlob, filename)
        URL.revokeObjectURL(url)
      }, 'image/png')
    }
    img.src = url
  }
</script>

<PageHero
  title="Logo"
  subtitle="Our logo is the cornerstone of the Nimtech brand. Use it consistently across all applications."
  accent="#6966DA"
/>

<section class="px-6 pb-20">
  <div class="max-w-7xl mx-auto">
    <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white mb-8">Digital Usage</h2>
    <div class="grid md:grid-cols-2 gap-8 mb-20">
      <LogoShowcase variant="dark" label="Primary — Dark Background" />
      <LogoShowcase variant="light" label="Primary — Light Background" />
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white mb-8">Icon Only</h2>
    <div class="grid md:grid-cols-2 gap-8 mb-20">
      <div class="rounded-xl overflow-hidden border border-soft-purple dark:border-bluegray-700">
        <div class="bg-navy dark:bg-bluegray-900 flex items-center justify-center p-12">
          <svg bind:this={iconDarkSvg} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" class="h-16 w-auto">
            <path stroke="#ffffff" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
            <path fill="#ffffff" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
            <path stroke="#ffffff" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
            <circle cx="479.5" cy="2856.5" r="479.5" fill="#ffffff"/>
          </svg>
        </div>
        <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3 flex items-center justify-between">
          <div>
            <p class="font-body font-medium text-sm text-navy dark:text-white">Icon — Dark Background</p>
            <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1">For favicons, app icons, and compact spaces</p>
          </div>
          <div class="flex gap-2">
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadSvg(iconDarkSvg, 'nimtech-icon-dark.svg')}
            >
              SVG
            </button>
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadPng(iconDarkSvg, 'nimtech-icon-dark.png')}
            >
              PNG
            </button>
          </div>
        </div>
      </div>

      <div class="rounded-xl overflow-hidden border border-soft-purple dark:border-bluegray-700">
        <div class="bg-soft-purple dark:bg-bluegray-700 flex items-center justify-center p-12">
          <svg bind:this={iconLightSvg} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" class="h-16 w-auto">
            <path stroke="#131322" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
            <path fill="#131322" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
            <path stroke="#131322" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
            <circle cx="479.5" cy="2856.5" r="479.5" fill="#131322"/>
          </svg>
        </div>
        <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3 flex items-center justify-between">
          <div>
            <p class="font-body font-medium text-sm text-navy dark:text-white">Icon — Light Background</p>
            <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1">For favicons, app icons, and compact spaces</p>
          </div>
          <div class="flex gap-2">
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadSvg(iconLightSvg, 'nimtech-icon-light.svg')}
            >
              SVG
            </button>
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadPng(iconLightSvg, 'nimtech-icon-light.png')}
            >
              PNG
            </button>
          </div>
        </div>
      </div>
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white mb-8">Filled Mark</h2>
    <div class="grid md:grid-cols-2 gap-8 mb-20">
      <div class="rounded-xl overflow-hidden border border-soft-purple dark:border-bluegray-700">
        <div class="bg-soft-purple dark:bg-bluegray-700 flex items-center justify-center p-12">
          <svg bind:this={markLightSvg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 497.28 390" class="h-16 w-auto">
            <path fill="#131322" d="M497.21 0.01H282.92V207.3L91.3 15.67c-20.87-20.87-54.73-20.87-75.6 0-20.87 20.87-20.87 54.74 0 75.61l282.92 282.93c20.87 20.87 54.73 20.87 75.6 0 10.43-10.43 15.66-24.14 15.66-38V106.96h107.33Z"/>
            <path fill="#131322" d="M53.53 282.87c29.55 0 53.52 23.97 53.52 53.52 0 14.28-5.64 27.99-15.7 38.05-10.06 10.06-23.77 15.7-38.05 15.7-29.55 0-53.52-23.97-53.52-53.52 0-29.55 23.97-53.52 53.52-53.52 14.28 0 27.99 5.64 38.05 15.7 0-0.01-10.06-15.93-38.05-15.93z"/>
          </svg>
        </div>
        <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3 flex items-center justify-between">
          <div>
            <p class="font-body font-medium text-sm text-navy dark:text-white">Filled Mark — Light Background</p>
            <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1">Alternate filled version for print and solid applications</p>
          </div>
          <div class="flex gap-2">
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadSvg(markLightSvg, 'nimtech-mark-light.svg')}
            >
              SVG
            </button>
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadPng(markLightSvg, 'nimtech-mark-light.png')}
            >
              PNG
            </button>
          </div>
        </div>
      </div>

      <div class="rounded-xl overflow-hidden border border-soft-purple dark:border-bluegray-700">
        <div class="bg-navy dark:bg-bluegray-900 flex items-center justify-center p-12">
          <svg bind:this={markDarkSvg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 497.28 390" class="h-16 w-auto">
            <path fill="#ffffff" d="M497.21 0.01H282.92V207.3L91.3 15.67c-20.87-20.87-54.73-20.87-75.6 0-20.87 20.87-20.87 54.74 0 75.61l282.92 282.93c20.87 20.87 54.73 20.87 75.6 0 10.43-10.43 15.66-24.14 15.66-38V106.96h107.33Z"/>
            <path fill="#ffffff" d="M53.53 282.87c29.55 0 53.52 23.97 53.52 53.52 0 14.28-5.64 27.99-15.7 38.05-10.06 10.06-23.77 15.7-38.05 15.7-29.55 0-53.52-23.97-53.52-53.52 0-29.55 23.97-53.52 53.52-53.52 14.28 0 27.99 5.64 38.05 15.7 0-0.01-10.06-15.93-38.05-15.93z"/>
          </svg>
        </div>
        <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3 flex items-center justify-between">
          <div>
            <p class="font-body font-medium text-sm text-navy dark:text-white">Filled Mark — Dark Background</p>
            <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1">Alternate filled version for print and solid applications</p>
          </div>
          <div class="flex gap-2">
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadSvg(markDarkSvg, 'nimtech-mark-dark.svg')}
            >
              SVG
            </button>
            <button
              class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
              onclick={() => downloadPng(markDarkSvg, 'nimtech-mark-dark.png')}
            >
              PNG
            </button>
          </div>
        </div>
      </div>
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white mb-8">Text Only</h2>
    <div class="grid md:grid-cols-2 gap-8 mb-20">
      {#each digitalLogos.filter(l => l.label.startsWith('Text')) as logo}
        <LogoDownloadCard {...logo} />
      {/each}
    </div>

    <div class="mb-20">
      <div class="flex items-center gap-4 mb-4">
        <div class="w-12 h-1 rounded-full bg-indigo"></div>
        <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white">Digital Downloads</h2>
      </div>
      <p class="font-body text-body-base text-navy/70 dark:text-white/85 mb-8">
        Optimized for screens — SVG, PNG, and PDF formats for web, app, and presentation use.
      </p>
      <div class="grid md:grid-cols-2 gap-8">
        {#each digitalLogos as logo}
          <LogoDownloadCard {...logo} />
        {/each}
      </div>
    </div>

    <div class="mb-20">
      <div class="flex items-center gap-4 mb-4">
        <div class="w-12 h-1 rounded-full bg-coral"></div>
        <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white">Print Downloads</h2>
      </div>
      <p class="font-body text-body-base text-navy/70 dark:text-white/85 mb-8">
        Print-ready files with 3 mm bleed and no-bleed variants in SVG and PDF formats.
      </p>
      <div class="grid md:grid-cols-2 gap-8">
        {#each printLogos as logo}
          <LogoDownloadCard {...logo} />
        {/each}
      </div>
    </div>

    <h2 class="font-title font-semibold text-title-lg text-navy dark:text-white mb-6">Usage Guidelines</h2>
    <div class="bg-white dark:bg-bluegray-800 rounded-xl p-8">
      <ul class="space-y-4">
        {#each logoGuidelines as guideline}
          <li class="flex items-start gap-3">
            <span class="w-1.5 h-1.5 rounded-full bg-coral mt-2 shrink-0"></span>
            <span class="font-body text-body-base text-navy/70 dark:text-white/85">{guideline}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
