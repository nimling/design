<script lang="ts">
  import { _ } from 'svelte-i18n'
  import type { ColorToken } from '@lib/brandData'

  interface Props {
    color: ColorToken
    size?: 'sm' | 'lg'
  }

  let { color, size = 'lg' }: Props = $props()

  let copied = $state(false)

  const copyHex = async () => {
    await navigator.clipboard.writeText(color.hex)
    copied = true
    setTimeout(() => (copied = false), 1500)
  }

  const isLight = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return (r * 299 + g * 587 + b * 114) / 1000 > 150
  }
</script>

<button class="swatch card" onclick={copyHex}>
  <span class={["chip-area", size, { "ink-dark": isLight(color.hex) }]} style:background={color.hex}>
    <span class="mono hex">{copied ? $_('common.copied') : color.hex}</span>
  </span>
  <span class="card-foot">
    <span>
      <span class="card-label">{color.name}</span>
      <span class="card-desc">{$_(`colors.usage.${color.id}`)}</span>
    </span>
  </span>
</button>

<style>
  .swatch {
    display: block;
    inline-size: 100%;
    text-align: start;
    transition: transform 150ms ease;
  }

  .swatch:hover {
    transform: scale(1.02);
  }

  .chip-area {
    display: flex;
    align-items: flex-end;
    padding: 1rem;
    block-size: 8rem;
    color: #ffffff;
  }

  .chip-area.sm {
    block-size: 5rem;
  }

  .chip-area.ink-dark {
    color: var(--nim-navy);
  }

  .hex {
    font-size: var(--nim-body-xs);
    font-weight: 500;
  }

  .card-label,
  .card-desc {
    display: block;
  }
</style>
