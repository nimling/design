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

<div class="rounded-xl overflow-hidden">
  <div
    class="flex items-center justify-center p-12"
    class:bg-navy={variant === 'dark'}
    class:bg-light-bg={variant === 'light'}
  >
    <img src={preview} alt={label} class="h-16 w-auto" />
  </div>
  <div class="bg-white border border-soft-purple border-t-0 rounded-b-xl px-4 py-3 flex items-center justify-between gap-4">
    <div class="shrink-0">
      <p class="font-body font-medium text-sm text-navy">{label}</p>
      <p class="font-body text-xs text-navy/50 mt-1">{description}</p>
    </div>
    <div class="flex flex-wrap gap-2 justify-end">
      {#each formats as format}
        <a
          href={format.href}
          download
          class="px-2.5 py-1 text-xs font-medium font-body rounded-md bg-soft-purple text-navy/70 hover:bg-indigo hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          {format.label}
        </a>
      {/each}
    </div>
  </div>
</div>
