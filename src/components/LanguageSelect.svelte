<script lang="ts">
  import { _, locale } from 'svelte-i18n'
  import Menu from '@components/Menu.svelte'
  import { languages } from '@lib/i18n'

  const current = $derived(languages.find((l) => l.code === $locale) ?? languages[1])
</script>

<Menu label={$_('nav.language')} align="end">
  {#snippet trigger()}
    <span>{current.short}</span>
  {/snippet}
  {#snippet children(close)}
    {#each languages as lang}
      <button
        role="menuitemradio"
        aria-checked={$locale === lang.code}
        class={{ 'selected': $locale === lang.code }}
        onclick={() => {
          locale.set(lang.code)
          close()
        }}
      >
        {lang.label}
      </button>
    {/each}
  {/snippet}
</Menu>
