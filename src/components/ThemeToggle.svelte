<script lang="ts">
  import { _ } from 'svelte-i18n'
  import { theme, toggleTheme } from '@lib/theme.svelte'
</script>

<button class="toggle" onclick={toggleTheme} aria-label={$_('nav.toggleTheme')}>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    {#if theme.current === 'dark'}
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364-.707-.707M6.343 6.343l-.707-.707m12.728 0-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
    {:else}
      <path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646z" />
    {/if}
  </svg>
</button>

<style>
  .toggle {
    display: grid;
    place-items: center;
    padding: 0.25rem;
    color: color-mix(in srgb, #ffffff 70%, transparent);
    transition: color 150ms ease;
  }

  .toggle:hover {
    color: #ffffff;
  }

  svg {
    inline-size: 1.25rem;
    block-size: 1.25rem;
  }
</style>
