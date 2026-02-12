<script lang="ts">
  interface Props {
    variant: 'dark' | 'light'
    label: string
  }

  let { variant, label }: Props = $props()
</script>

<div class="rounded-xl overflow-hidden">
  <div
    class="flex items-center justify-center p-12"
    class:bg-navy={variant === 'dark'}
    class:bg-light-bg={variant === 'light'}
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
  <div class="bg-white border border-soft-purple border-t-0 rounded-b-xl px-4 py-3">
    <p class="font-body font-medium text-sm text-navy">{label}</p>
    <p class="font-body text-xs text-navy/50 mt-1">
      {variant === 'dark' ? 'White logo on dark backgrounds' : 'Navy logo on light backgrounds'}
    </p>
  </div>
</div>
