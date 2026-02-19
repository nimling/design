<script lang="ts">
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
    setTimeout(() => copied = false, 1500)
  }

  const isLight = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return (r * 299 + g * 587 + b * 114) / 1000 > 150
  }
</script>

<button
  class="rounded-xl overflow-hidden transition-transform hover:scale-[1.02] cursor-pointer text-left w-full border border-soft-purple dark:border-bluegray-700"
  onclick={copyHex}
>
  <div
    class="flex items-end p-4 rounded-t-xl"
    class:h-32={size === 'lg'}
    class:h-20={size === 'sm'}
    style:background={color.hex}
  >
    <span
      class="font-mono text-xs font-medium"
      class:text-navy={isLight(color.hex)}
      class:text-white={!isLight(color.hex)}
    >
      {copied ? 'Copied!' : color.hex}
    </span>
  </div>
  <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3">
    <p class="font-body font-medium text-sm text-navy dark:text-white">{color.name}</p>
    <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1">{color.usage}</p>
  </div>
</button>
