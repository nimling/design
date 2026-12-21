<script lang="ts">
  import { _, json } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import TypeSpecTable from '@components/TypeSpecTable.svelte'
  import { titleSpecs, bodySpecs } from '@lib/brandData'

  const guidelines = $derived(($json('typography.guidelines') as string[]) ?? [])
  const samples = $derived([
    { label: 'Title XL', cls: 'title-xl', text: $_('typography.samples.titleXl') },
    { label: 'Title L', cls: 'title-lg', text: $_('typography.samples.titleL') },
    { label: 'Title M', cls: 'title-md', text: $_('typography.samples.titleM') },
    { label: 'Body L', cls: 'body-lg', text: $_('typography.samples.bodyL') },
    { label: 'Body Base', cls: 'body-base', text: $_('typography.samples.bodyBase') },
  ])
</script>

<div class="page">
  <PageHero title={$_('typography.title')} subtitle={$_('typography.subtitle')} accent="var(--nim-indigo)" />

  <section class="block families">
    <div class="panel">
      <h3 class="title-md">Titillium Web</h3>
      <p class="small faint">{$_('typography.families.title')}</p>
      <p class="glyphs title">Aa Bb Cc</p>
      <p class="alphabet title">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</p>
    </div>
    <div class="panel">
      <h3 class="title-md">Work Sans</h3>
      <p class="small faint">{$_('typography.families.body')}</p>
      <p class="glyphs">Aa Bb Cc</p>
      <p class="alphabet">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789</p>
    </div>
  </section>

  <section class="block">
    <TypeSpecTable title={$_('typography.titleScale')} specs={titleSpecs} />
    <TypeSpecTable title={$_('typography.bodyScale')} specs={bodySpecs} />
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('typography.liveExamples')}</h2>
    <div class="panel samples">
      {#each samples as sample, i}
        <div class={{ 'rule': i === 3 }}>
          <span class="overline">{sample.label}</span>
          <p class={sample.cls}>{sample.text}</p>
        </div>
      {/each}
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('typography.guidelinesTitle')}</h2>
    <div class="panel">
      <ul class="dots" style="--dot: var(--nim-indigo)">
        {#each guidelines as line}<li>{line}</li>{/each}
      </ul>
    </div>
  </section>
</div>

<style>
  .families {
    display: grid;
    gap: 3rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
  }

  .families .title-md {
    margin-block-end: 0.5rem;
  }

  .glyphs {
    margin-block: 1.5rem 1rem;
    font-size: 3rem;
    line-height: 1.25;
  }

  .alphabet {
    font-size: 1.25rem;
    line-height: 1.75rem;
    color: var(--mar-text-faint-color);
    overflow-wrap: anywhere;
  }

  .title {
    font-family: var(--nim-font-title);
    font-weight: 600;
  }

  .samples {
    display: grid;
    gap: 1.5rem;
  }

  .samples > div {
    max-width: 42rem;
  }

  .samples .rule {
    padding-block-start: 1rem;
    border-block-start: 1px solid var(--mar-content-border-color);
  }

  .samples .title-lg,
  .samples .title-md {
    margin: 0;
  }

  .body-lg {
    font-size: var(--nim-body-lg);
    color: var(--mar-text-muted-color);
  }

  .body-base {
    color: var(--mar-text-muted-color);
  }
</style>
