<script lang="ts">
  import { _, json } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import LogoShowcase from '@components/LogoShowcase.svelte'
  import LogoDownloadCard from '@components/LogoDownloadCard.svelte'
  import { digitalLogos, printLogos } from '@lib/brandData'

  interface MarkVariant {
    id: string
    stage: 'dark' | 'light'
    color: string
    file: string
  }

  const icons: MarkVariant[] = [
    { id: 'iconDark', stage: 'dark', color: '#ffffff', file: 'nimtech-icon-dark' },
    { id: 'iconLight', stage: 'light', color: '#131322', file: 'nimtech-icon-light' },
  ]

  const marks: MarkVariant[] = [
    { id: 'markLight', stage: 'light', color: '#131322', file: 'nimtech-mark-light' },
    { id: 'markDark', stage: 'dark', color: '#ffffff', file: 'nimtech-mark-dark' },
  ]

  const svgs: Record<string, SVGSVGElement> = $state({})

  const guidelines = $derived(($json('logo.guidelines') as string[]) ?? [])

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const serialize = (svg: SVGSVGElement, width?: number, height?: number) => {
    const clone = svg.cloneNode(true) as SVGSVGElement
    clone.removeAttribute('class')
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    if (width && height) {
      clone.setAttribute('width', String(width))
      clone.setAttribute('height', String(height))
    }
    return new XMLSerializer().serializeToString(clone)
  }

  const downloadSvg = (id: string, filename: string) => {
    triggerDownload(new Blob([serialize(svgs[id])], { type: 'image/svg+xml' }), filename)
  }

  const downloadPng = (id: string, filename: string) => {
    const svg = svgs[id]
    const [, , w, h] = svg.getAttribute('viewBox')!.split(' ').map(Number)
    const width = 800
    const height = Math.round(width / (w / h))
    const url = URL.createObjectURL(new Blob([serialize(svg, width, height)], { type: 'image/svg+xml' }))
    const img = new Image()
    img.onload = () => {
      const scale = 2
      const canvas = document.createElement('canvas')
      canvas.width = width * scale
      canvas.height = height * scale
      canvas.getContext('2d')!.drawImage(img, 0, 0, width * scale, height * scale)
      canvas.toBlob((png) => {
        if (png) triggerDownload(png, filename)
        URL.revokeObjectURL(url)
      }, 'image/png')
    }
    img.src = url
  }
</script>

<div class="page">
  <PageHero title={$_('logo.title')} subtitle={$_('logo.subtitle')} accent="var(--nim-indigo)" />

  <section class="block">
    <h2 class="title-lg">{$_('logo.digitalUsage')}</h2>
    <div class="grid wide">
      <LogoShowcase variant="dark" />
      <LogoShowcase variant="light" />
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('logo.iconOnly')}</h2>
    <div class="grid wide">
      {#each icons as icon}
        <div class="card">
          <div class="card-stage {icon.stage}">
            <svg bind:this={svgs[icon.id]} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" class="mark">
              <path stroke={icon.color} stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91" />
              <path fill={icon.color} d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z" />
              <path stroke={icon.color} stroke-linecap="square" stroke-width="901" d="M3775 451h-935" />
              <circle cx="479.5" cy="2856.5" r="479.5" fill={icon.color} />
            </svg>
          </div>
          <div class="card-foot">
            <div>
              <p class="card-label">{$_(`logo.marks.${icon.id}.label`)}</p>
              <p class="card-desc">{$_(`logo.marks.${icon.id}.description`)}</p>
            </div>
            <div class="chips">
              <button class="chip" onclick={() => downloadSvg(icon.id, `${icon.file}.svg`)}>SVG</button>
              <button class="chip" onclick={() => downloadPng(icon.id, `${icon.file}.png`)}>PNG</button>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('logo.filledMark')}</h2>
    <div class="grid wide">
      {#each marks as mark}
        <div class="card">
          <div class="card-stage {mark.stage}">
            <svg bind:this={svgs[mark.id]} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 497.28 390" class="mark">
              <path fill={mark.color} d="M497.21 0.01H282.92V207.3L91.3 15.67c-20.87-20.87-54.73-20.87-75.6 0-20.87 20.87-20.87 54.74 0 75.61l282.92 282.93c20.87 20.87 54.73 20.87 75.6 0 10.43-10.43 15.66-24.14 15.66-38V106.96h107.33Z" />
              <path fill={mark.color} d="M53.53 282.87c29.55 0 53.52 23.97 53.52 53.52 0 14.28-5.64 27.99-15.7 38.05-10.06 10.06-23.77 15.7-38.05 15.7-29.55 0-53.52-23.97-53.52-53.52 0-29.55 23.97-53.52 53.52-53.52 14.28 0 27.99 5.64 38.05 15.7 0-0.01-10.06-15.93-38.05-15.93z" />
            </svg>
          </div>
          <div class="card-foot">
            <div>
              <p class="card-label">{$_(`logo.marks.${mark.id}.label`)}</p>
              <p class="card-desc">{$_(`logo.marks.${mark.id}.description`)}</p>
            </div>
            <div class="chips">
              <button class="chip" onclick={() => downloadSvg(mark.id, `${mark.file}.svg`)}>SVG</button>
              <button class="chip" onclick={() => downloadPng(mark.id, `${mark.file}.png`)}>PNG</button>
            </div>
          </div>
        </div>
      {/each}
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('logo.textOnly')}</h2>
    <div class="grid wide">
      {#each digitalLogos.filter((l) => l.id.startsWith('text')) as logo}
        <LogoDownloadCard {logo} />
      {/each}
    </div>
  </section>

  <section class="block">
    <div class="heading">
      <span class="bar indigo"></span>
      <h2 class="title-lg">{$_('logo.digitalDownloads.title')}</h2>
    </div>
    <p class="text">{$_('logo.digitalDownloads.text')}</p>
    <div class="grid wide">
      {#each digitalLogos as logo}
        <LogoDownloadCard {logo} />
      {/each}
    </div>
  </section>

  <section class="block">
    <div class="heading">
      <span class="bar coral"></span>
      <h2 class="title-lg">{$_('logo.printDownloads.title')}</h2>
    </div>
    <p class="text">{$_('logo.printDownloads.text')}</p>
    <div class="grid wide">
      {#each printLogos as logo}
        <LogoDownloadCard {logo} />
      {/each}
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('logo.guidelinesTitle')}</h2>
    <div class="panel">
      <ul class="dots">
        {#each guidelines as line}
          <li>{line}</li>
        {/each}
      </ul>
    </div>
  </section>
</div>

<style>
  .mark {
    block-size: 4rem;
    inline-size: auto;
  }

  .heading {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-block-end: 1rem;
  }

  .heading .title-lg {
    margin: 0;
  }

  .bar {
    inline-size: 3rem;
    block-size: 0.25rem;
    border-radius: var(--mar-radius-full);
  }

  .bar.indigo {
    background: var(--nim-indigo);
  }

  .bar.coral {
    background: var(--nim-coral);
  }
</style>
