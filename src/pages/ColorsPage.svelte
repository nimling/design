<script lang="ts">
  import { _, json } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import ColorSwatch from '@components/ColorSwatch.svelte'
  import { primaryColors, secondaryColors, neutralColors, blueGrayColors, contrastGuidelines } from '@lib/brandData'

  const groups = [
    { key: 'primary', colors: primaryColors, size: 'lg' as const },
    { key: 'secondary', colors: secondaryColors, size: 'lg' as const },
    { key: 'neutrals', colors: neutralColors, size: 'lg' as const },
    { key: 'blueGrays', colors: blueGrayColors, size: 'sm' as const },
  ]

  const dos = $derived(($json('colors.do') as string[]) ?? [])
  const donts = $derived(($json('colors.dont') as string[]) ?? [])
</script>

<div class="page">
  <PageHero title={$_('colors.title')} subtitle={$_('colors.subtitle')} accent="var(--nim-coral)" />

  {#each groups as group}
    <section class="block">
      <h2 class="title-lg">{$_(`colors.groups.${group.key}.title`)}</h2>
      <p class="text">{$_(`colors.groups.${group.key}.text`)}</p>
      <div class="grid narrow">
        {#each group.colors as color}
          <ColorSwatch {color} size={group.size} />
        {/each}
      </div>
    </section>
  {/each}

  <section class="block">
    <h2 class="title-lg">{$_('colors.contrast.title')}</h2>
    <p class="text">{$_('colors.contrast.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead>
          <tr>
            <th>{$_('colors.contrast.foreground')}</th>
            <th>{$_('colors.contrast.background')}</th>
            <th>{$_('colors.contrast.preview')}</th>
            <th>{$_('colors.contrast.ratio')}</th>
            <th>{$_('colors.contrast.level')}</th>
          </tr>
        </thead>
        <tbody>
          {#each contrastGuidelines as pair}
            <tr>
              <td><span class="hex"><span class="dot" style:background={pair.foreground}></span><span class="mono">{pair.foreground}</span></span></td>
              <td><span class="hex"><span class="dot" style:background={pair.background}></span><span class="mono">{pair.background}</span></span></td>
              <td><span class="sample" style:color={pair.foreground} style:background={pair.background}>{$_('colors.contrast.sample')}</span></td>
              <td class="mono">{pair.ratio}</td>
              <td><span class="level {pair.level.toLowerCase()}">{pair.level}</span></td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('colors.guidelinesTitle')}</h2>
    <div class="verdicts">
      <div class="panel">
        <h3 class="title-md verdict-title do">{$_('common.do')}</h3>
        <ul class="dots">
          {#each dos as line}<li>{line}</li>{/each}
        </ul>
      </div>
      <div class="panel">
        <h3 class="title-md verdict-title dont">{$_('common.dont')}</h3>
        <ul class="dots">
          {#each donts as line}<li>{line}</li>{/each}
        </ul>
      </div>
    </div>
  </section>
</div>

<style>
  .hex {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }

  .dot {
    inline-size: 1rem;
    block-size: 1rem;
    border-radius: 0.25rem;
    border: 1px solid var(--mar-content-border-color);
  }

  .sample {
    padding: 0.25rem 0.75rem;
    border-radius: 0.25rem;
    font-weight: 500;
  }

  .level {
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    font-size: var(--nim-body-xs);
    font-weight: 500;
  }

  .level.aaa {
    background: color-mix(in srgb, var(--mar-success-color) 16%, transparent);
    color: var(--mar-success-color);
  }

  .level.aa {
    background: color-mix(in srgb, var(--mar-info-color) 16%, transparent);
    color: var(--mar-info-color);
  }
</style>
