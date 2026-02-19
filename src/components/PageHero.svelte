<script lang="ts">
  interface Props {
    title: string
    subtitle?: string
    accent?: string
  }

  let { title, subtitle = '', accent = '' }: Props = $props()
</script>

<section class="pt-24 pb-16 px-6">
  <div class="max-w-7xl mx-auto">
    {#if accent}
      <div class="w-12 h-1 mb-6 rounded-full" style:background={accent}></div>
    {/if}
    <h1 class="font-title font-semibold text-title-xl text-navy dark:text-white mb-4">{title}</h1>
    {#if subtitle}
      <p class="font-body text-body-lg text-navy/60 dark:text-white/75 max-w-2xl">{subtitle}</p>
    {/if}
  </div>
</section>
