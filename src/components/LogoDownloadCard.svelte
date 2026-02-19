<script lang="ts">
  import type { LogoFormat } from '@lib/brandData'

  interface Props {
    label: string
    description: string
    variant: 'dark' | 'light'
    preview: string
    formats: LogoFormat[]
  }

  let { label, description, variant, preview, formats }: Props = $props()
</script>

<div class="rounded-xl overflow-hidden border border-soft-purple dark:border-bluegray-700">
  <div
    class="flex items-center justify-center p-12"
    class:bg-navy={variant === 'dark'}
    class:dark:bg-bluegray-900={variant === 'dark'}
    class:bg-soft-purple={variant === 'light'}
    class:dark:bg-bluegray-700={variant === 'light'}
  >
    <img src={preview} alt={label} class="h-16 w-auto" />
  </div>
  <div class="bg-white dark:bg-bluegray-800 border-t border-soft-purple dark:border-bluegray-700 px-4 py-3 flex items-center justify-between gap-4">
    <div class="shrink-0">
      <p class="font-body font-medium text-sm text-navy dark:text-white">{label}</p>
      <p class="font-body text-xs text-navy/50 dark:text-white/60 mt-1">{description}</p>
    </div>
    <div class="flex flex-wrap gap-2 justify-end">
      {#each formats as format}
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
