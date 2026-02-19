<script lang="ts">
  interface Props {
    variant: 'dark' | 'light'
    label: string
  }

  let { variant, label }: Props = $props()

  const color = $derived(variant === 'dark' ? '#ffffff' : '#131322')

  function buildFullLogoSvg(): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11000 3336" width="1100" height="334">
  <path stroke="${color}" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91" fill="none"/>
  <path fill="${color}" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
  <path stroke="${color}" stroke-linecap="square" stroke-width="901" d="M3775 451h-935" fill="none"/>
  <circle cx="479.5" cy="2856.5" r="479.5" fill="${color}"/>
  <text x="4700" y="1868" font-family="'Titillium Web', sans-serif" font-weight="600" font-size="1500" fill="${color}" letter-spacing="80">nimtech</text>
</svg>`
  }

  function buildIconSvg(width: number, height: number): string {
    return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" width="${width}" height="${height}">
  <path stroke="${color}" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
  <path fill="${color}" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
  <path stroke="${color}" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
  <circle cx="479.5" cy="2856.5" r="479.5" fill="${color}"/>
</svg>`
  }

  function triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  function downloadSvg() {
    const blob = new Blob([buildFullLogoSvg()], { type: 'image/svg+xml' })
    triggerDownload(blob, `nimtech-logo-${variant}.svg`)
  }

  function downloadPng() {
    const iconHeight = 200
    const iconWidth = Math.round(iconHeight * 4226 / 3336)
    const img = new Image()
    const blob = new Blob([buildIconSvg(iconWidth, iconHeight)], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)

    img.onload = () => {
      const fontSize = 108
      const gap = 50
      const tmpCanvas = document.createElement('canvas')
      const tmpCtx = tmpCanvas.getContext('2d')!
      tmpCtx.font = `600 ${fontSize}px "Titillium Web", sans-serif`
      const textWidth = tmpCtx.measureText('nimtech').width

      const canvasWidth = iconWidth + gap + textWidth + 20
      const canvasHeight = iconHeight
      const pixelScale = 3

      const canvas = document.createElement('canvas')
      canvas.width = Math.round(canvasWidth * pixelScale)
      canvas.height = Math.round(canvasHeight * pixelScale)
      const ctx = canvas.getContext('2d')!
      ctx.scale(pixelScale, pixelScale)

      ctx.drawImage(img, 0, 0, iconWidth, iconHeight)

      ctx.font = `600 ${fontSize}px "Titillium Web", sans-serif`
      ctx.fillStyle = color
      ctx.textBaseline = 'middle'
      ctx.fillText('nimtech', iconWidth + gap, iconHeight / 2 + 5)

      canvas.toBlob((pngBlob) => {
        if (pngBlob) triggerDownload(pngBlob, `nimtech-logo-${variant}.png`)
        URL.revokeObjectURL(url)
      }, 'image/png')
    }
    img.src = url
  }
</script>

<div class="rounded-xl overflow-hidden border border-soft-purple dark:border-bluegray-700">
  <div
    class="flex items-center justify-center p-12"
    class:bg-navy={variant === 'dark'}
    class:dark:bg-bluegray-900={variant === 'dark'}
    class:bg-soft-purple={variant === 'light'}
    class:dark:bg-bluegray-700={variant === 'light'}
  >
    <div class="flex items-center gap-4">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" class="h-10 w-auto">
        {#if variant === 'dark'}
          <path stroke="#ffffff" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
          <path fill="#ffffff" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
          <path stroke="#ffffff" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
          <circle cx="479.5" cy="2856.5" r="479.5" fill="#ffffff"/>
        {:else}
          <path stroke="#131322" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91"/>
          <path fill="#131322" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
          <path stroke="#131322" stroke-linecap="square" stroke-width="901" d="M3775 451h-935"/>
          <circle cx="479.5" cy="2856.5" r="479.5" fill="#131322"/>
        {/if}
      </svg>
      <span
        class="font-title font-semibold text-2xl tracking-wide"
        class:text-white={variant === 'dark'}
        class:text-navy={variant === 'light'}
      >
        nimtech
      </span>
    </div>
  </div>
  <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3 flex items-center justify-between">
    <div>
      <p class="font-body font-medium text-sm text-navy dark:text-white">{label}</p>
      <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1">
        {variant === 'dark' ? 'White logo on dark backgrounds' : 'Navy logo on light backgrounds'}
      </p>
    </div>
    <div class="flex gap-2">
      <button
        class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
        onclick={downloadSvg}
      >
        SVG
      </button>
      <button
        class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple dark:bg-bluegray-700 text-navy/70 dark:text-white/85 hover:bg-indigo hover:text-white transition-colors cursor-pointer"
        onclick={downloadPng}
      >
        PNG
      </button>
    </div>
  </div>
</div>
