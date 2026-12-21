<script lang="ts">
  import { _ } from 'svelte-i18n'
  import NimMark from '@components/NimMark.svelte'

  interface Props {
    variant: 'dark' | 'light'
  }

  let { variant }: Props = $props()

  const color = $derived(variant === 'dark' ? '#ffffff' : '#131322')

  const paths = (stroke: string) => `
  <path stroke="${stroke}" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91" fill="none"/>
  <path fill="${stroke}" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z"/>
  <path stroke="${stroke}" stroke-linecap="square" stroke-width="901" d="M3775 451h-935" fill="none"/>
  <circle cx="479.5" cy="2856.5" r="479.5" fill="${stroke}"/>`

  const fullLogoSvg = () =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11000 3336" width="1100" height="334">${paths(color)}
  <text x="4700" y="1868" font-family="'Titillium Web', sans-serif" font-weight="600" font-size="1500" fill="${color}" letter-spacing="80">nimtech</text>
</svg>`

  const iconSvg = (width: number, height: number) =>
    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" width="${width}" height="${height}">${paths(color)}
</svg>`

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  const downloadSvg = () => {
    triggerDownload(new Blob([fullLogoSvg()], { type: 'image/svg+xml' }), `nimtech-logo-${variant}.svg`)
  }

  const downloadPng = () => {
    const iconHeight = 200
    const iconWidth = Math.round((iconHeight * 4226) / 3336)
    const img = new Image()
    const url = URL.createObjectURL(new Blob([iconSvg(iconWidth, iconHeight)], { type: 'image/svg+xml' }))

    img.onload = () => {
      const fontSize = 108
      const gap = 50
      const measure = document.createElement('canvas').getContext('2d')!
      measure.font = `600 ${fontSize}px "Titillium Web", sans-serif`
      const textWidth = measure.measureText('nimtech').width
      const scale = 3

      const canvas = document.createElement('canvas')
      canvas.width = Math.round((iconWidth + gap + textWidth + 20) * scale)
      canvas.height = Math.round(iconHeight * scale)
      const ctx = canvas.getContext('2d')!
      ctx.scale(scale, scale)
      ctx.drawImage(img, 0, 0, iconWidth, iconHeight)
      ctx.font = `600 ${fontSize}px "Titillium Web", sans-serif`
      ctx.fillStyle = color
      ctx.textBaseline = 'middle'
      ctx.fillText('nimtech', iconWidth + gap, iconHeight / 2 + 5)

      canvas.toBlob((png) => {
        if (png) triggerDownload(png, `nimtech-logo-${variant}.png`)
        URL.revokeObjectURL(url)
      }, 'image/png')
    }
    img.src = url
  }
</script>

<div class="card">
  <div class="card-stage {variant}">
    <div class="lockup" style:color>
      <NimMark class="lockup-mark" />
      <span>nimtech</span>
    </div>
  </div>
  <div class="card-foot">
    <div>
      <p class="card-label">{$_(`logo.showcase.${variant}.label`)}</p>
      <p class="card-desc">{$_(`logo.showcase.${variant}.description`)}</p>
    </div>
    <div class="chips">
      <button class="chip" onclick={downloadSvg}>SVG</button>
      <button class="chip" onclick={downloadPng}>PNG</button>
    </div>
  </div>
</div>

<style>
  .lockup {
    display: flex;
    align-items: center;
    gap: 1rem;
    font-family: 'Titillium Web', sans-serif;
    font-weight: 600;
    font-size: var(--nim-title-lg);
    letter-spacing: 0.03em;
  }

  .lockup :global(.lockup-mark) {
    block-size: 2.5rem;
    inline-size: auto;
  }
</style>
