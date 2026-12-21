<script lang="ts">
  interface Props {
    title: string
    subtitle?: string
    accent?: string
  }

  let { title, subtitle = '', accent = '' }: Props = $props()
</script>

<header class="hero">
  {#if accent}
    <span class="bar" style:background={accent}></span>
  {/if}
  <h1 class="title-xl">{title}</h1>
  {#if subtitle}
    <p class="lead">{subtitle}</p>
  {/if}
</header>

<style>
  .hero {
    padding-block: calc(var(--mar-nav-size) + 2rem) 4rem;
    display: grid;
    gap: 1rem;
  }

  .bar {
    inline-size: 3rem;
    block-size: 0.25rem;
    margin-block-end: 0.5rem;
    border-radius: var(--mar-radius-full);
  }
</style>
