<script lang="ts">
  import { _, locale } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import Rules from '@components/Rules.svelte'
  import { languages } from '@lib/i18n'
</script>

<div class="page">
  <PageHero title={$_('language.title')} subtitle={$_('language.subtitle')} accent="var(--nim-indigo)" />

  <section class="block">
    <h2 class="title-lg">{$_('language.selector.title')}</h2>
    <p class="text">{$_('language.selector.text')}</p>
    <div class="panel live">
      <div class="pill-tabs">
        {#each languages as lang (lang.code)}
          <button class={['pill-tab', { on: $locale === lang.code }]} aria-pressed={$locale === lang.code} onclick={() => locale.set(lang.code)}>
            {lang.label}
          </button>
        {/each}
      </div>
      <p class="small muted">{$_('language.selector.current')}: <span class="mono">{$locale}</span></p>
    </div>
    <div class="panel after"><Rules key="language.selector.rules" dot="var(--nim-indigo)" /></div>
  </section>

  <section>
    <h2 class="title-lg">{$_('language.wiring.title')}</h2>
    <p class="text">{$_('language.wiring.text')}</p>
    <div class="panel"><Rules key="language.wiring.rules" /></div>
  </section>
</div>

<style>
  .after {
    margin-block-start: 1.5rem;
  }

  .live {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }
</style>
