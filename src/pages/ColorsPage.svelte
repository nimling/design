<script lang="ts">
  import { _, json } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import ColorSwatch from '@components/ColorSwatch.svelte'
  import Example from '@components/Example.svelte'
  import { primaryColors, secondaryColors, neutralColors, blueGrayColors, contrastGuidelines } from '@lib/brandData'

  const groups = [
    { key: 'primary', colors: primaryColors, size: 'lg' as const },
    { key: 'secondary', colors: secondaryColors, size: 'lg' as const },
    { key: 'neutrals', colors: neutralColors, size: 'lg' as const },
    { key: 'blueGrays', colors: blueGrayColors, size: 'sm' as const },
  ]

  const contrastLimits = [
    { id: 'body', min: '7:1', max: '19:1' },
    { id: 'muted', min: '4.5:1', max: '⅔ × body' },
    { id: 'selected', min: '4.5:1', max: '19:1' },
    { id: 'large', min: '3:1', max: '19:1' },
    { id: 'control', min: '1.3:1', max: '2:1' },
    { id: 'focused', min: '3:1', max: '19:1' },
    { id: 'selector', min: '1.15:1', max: '2:1' },
    { id: 'hairline', min: '1.1:1', max: '1.6:1' },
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

  <section class="block">
    <h2 class="title-lg">{$_('colors.limits.title')}</h2>
    <p class="text">{$_('colors.limits.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead>
          <tr>
            <th>{$_('colors.limits.role')}</th>
            <th>{$_('colors.limits.min')}</th>
            <th>{$_('colors.limits.max')}</th>
          </tr>
        </thead>
        <tbody>
          {#each contrastLimits as row}
            <tr>
              <td>{$_(`colors.limits.items.${row.id}`)}</td>
              <td class="mono">{row.min}</td>
              <td class="mono">{row.max}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <div class="verdicts limits">
      <Example verdict="do" title={$_('colors.limits.examples.selected.do')} caption={$_('colors.limits.examples.selected.doCaption')}>
        <div class="grounds">
          <div class="nav-sample" style:background="#ffffff" style:color="#131322">
            <span class="nav-item on" style:background="#e2e2ee">{$_('colors.limits.labels.overview')}<em>14.3:1</em></span>
            <span class="nav-item" style:color="color-mix(in srgb, #131322 72%, #ffffff)">{$_('colors.limits.labels.settings')}<em>7.4:1</em></span>
          </div>
          <div class="nav-sample" style:background="#141422" style:color="#ffffff">
            <span class="nav-item on" style:background="#454558">{$_('colors.limits.labels.overview')}<em>9.4:1</em></span>
            <span class="nav-item" style:color="color-mix(in srgb, #ffffff 75%, #141422)">{$_('colors.limits.labels.settings')}<em>10.5:1</em></span>
          </div>
        </div>
      </Example>
      <Example verdict="dont" title={$_('colors.limits.examples.selected.dont')} caption={$_('colors.limits.examples.selected.dontCaption')}>
        <div class="grounds">
          <div class="nav-sample" style:background="#ffffff" style:color="#ffffff">
            <span class="nav-item on" style:background="#e4e4e7">{$_('colors.limits.labels.overview')}<em>1.3:1</em></span>
            <span class="nav-item" style:color="#131322">{$_('colors.limits.labels.settings')}<em>18.4:1</em></span>
          </div>
        </div>
      </Example>

      <Example verdict="do" title={$_('colors.limits.examples.muted.do')} caption={$_('colors.limits.examples.muted.doCaption')}>
        <div class="seg" style:background="#ffffff">
          <span class="seg-item on" style:background="#e2e2ee" style:color="#131322">{$_('colors.limits.labels.signals')}</span>
          <span class="seg-item" style:color="color-mix(in srgb, #131322 72%, #ffffff)">{$_('colors.limits.labels.people')}<em>7.4:1</em></span>
        </div>
      </Example>
      <Example verdict="dont" title={$_('colors.limits.examples.muted.dont')} caption={$_('colors.limits.examples.muted.dontCaption')}>
        <div class="seg" style:background="#ececee">
          <span class="seg-item on" style:background="#d8d8dc" style:color="#131322">{$_('colors.limits.labels.signals')}</span>
          <span class="seg-item" style:color="#c8c8cc">{$_('colors.limits.labels.people')}<em>1.4:1</em></span>
        </div>
      </Example>

      <Example verdict="do" title={$_('colors.limits.examples.max.do')} caption={$_('colors.limits.examples.max.doCaption')}>
        <div class="card-sample" style:background="#ffffff" style:color="#131322" style:border-color="#e2e2ee">
          <strong>{$_('colors.limits.labels.card')}</strong>
          <span>18.4:1 · 1.3:1</span>
        </div>
      </Example>
      <Example verdict="dont" title={$_('colors.limits.examples.max.dont')} caption={$_('colors.limits.examples.max.dontCaption')}>
        <div class="card-sample" style:background="#000000" style:color="#ffffff" style:border-color="#ffffff">
          <strong>{$_('colors.limits.labels.card')}</strong>
          <span>21:1 · 21:1</span>
        </div>
      </Example>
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
    border: 1px solid var(--content-border-color);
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
    background: color-mix(in srgb, var(--success-color) 16%, transparent);
    color: var(--success-color);
  }

  .level.aa {
    background: color-mix(in srgb, var(--info-color) 16%, transparent);
    color: var(--info-color);
  }

  .limits {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 26rem), 1fr));
    margin-block-start: 1.5rem;
  }

  .grounds {
    display: grid;
    gap: 0.75rem;
    grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr));
  }

  .nav-sample {
    display: grid;
    gap: 0.125rem;
    padding: 0.5rem;
    border-radius: var(--radius-content);
  }

  .nav-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gap-icon);
    min-block-size: var(--control-md);
    padding-inline: var(--row-pad-x);
    border-radius: var(--radius-control);
    font-size: 0.875rem;
    font-weight: 600;
  }

  em {
    font-family: var(--nim-font-mono);
    font-size: 0.75rem;
    font-style: normal;
    font-weight: 400;
    opacity: 0.8;
  }

  .seg {
    display: inline-flex;
    gap: 0.125rem;
    padding: 0.1875rem;
    border-radius: var(--radius-field);
  }

  .seg-item {
    display: inline-flex;
    align-items: center;
    gap: var(--gap-icon);
    min-block-size: var(--control-xs);
    padding: var(--control-pad-y) var(--control-pad-x);
    border-radius: calc(var(--radius-field) - 0.1875rem);
    font-size: 0.75rem;
    font-weight: 500;
  }

  .card-sample {
    display: grid;
    gap: 0.25rem;
    padding: var(--container-pad);
    border: 1px solid;
    border-radius: var(--radius-content);
    font-size: 0.875rem;
  }
</style>
