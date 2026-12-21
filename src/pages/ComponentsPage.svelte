<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import Rules from '@components/Rules.svelte'
  import Example from '@components/Example.svelte'

  const heights = [
    { token: '--control-xs', value: '1.5rem / 24px', id: 'xs' },
    { token: '--control-sm', value: '1.75rem / 28px', id: 'sm' },
    { token: '--control-md', value: '2rem / 32px', id: 'md' },
    { token: '--control-lg', value: '2.25rem / 36px', id: 'lg' },
    { token: '--control-touch', value: '3rem / 48px', id: 'touch' },
  ]

  const padding = [
    { token: '--control-pad-y / -x', value: '0.25em / 0.6667em', id: 'control' },
    { token: '--row-pad-x', value: '0.75em', id: 'row' },
    { token: '--container-pad', value: '1.5em', id: 'container' },
    { token: '--gap-icon', value: '0.5em', id: 'gapIcon' },
    { token: '--gap-items', value: '0.5em', id: 'gapItems' },
    { token: '--gap-groups', value: '1em', id: 'gapGroups' },
  ]

  const radii = [
    { token: '--radius-control', value: '0.375rem / 6px', id: 'control' },
    { token: '--radius-field', value: '0.625rem / 10px', id: 'field' },
    { token: '--radius-content', value: '0.75rem / 12px', id: 'content' },
    { token: '--radius-dialog', value: '1.25rem / 20px', id: 'dialog' },
    { token: '--radius-full', value: '999em', id: 'full' },
  ]

  const limits = [
    {
      id: 'text',
      rows: [
        { id: 'content', min: '1rem', max: '1.25rem', token: '--nim-body-base' },
        { id: 'interface', min: '0.8125rem', max: '1rem', token: '--nim-body-sm' },
        { id: 'small', min: '0.75rem', max: '0.8125rem', token: '--nim-body-xs' },
      ],
    },
    {
      id: 'heights',
      rows: [
        { id: 'control', min: '1.5rem', max: '2.25rem', token: '--control-xs … -lg' },
        { id: 'nav', min: '2rem', max: '2.25rem', token: '--control-md' },
        { id: 'touch', min: '2.75rem', max: '3rem', token: '--control-touch' },
      ],
    },
    {
      id: 'padding',
      rows: [
        { id: 'controlX', min: '0.5em', max: '0.75em', token: '--control-pad-x' },
        { id: 'row', min: '0.5em', max: '1em', token: '--row-pad-x' },
        { id: 'container', min: '1rem', max: '1.5rem', token: '--container-pad' },
        { id: 'inset', min: '0.5em', max: '0.75em', token: '--gap-items' },
        { id: 'gutter', min: '1rem', max: '1.5rem', token: '--page-gutter' },
      ],
    },
    {
      id: 'spacing',
      rows: [
        { id: 'icon', min: '0.375em', max: '0.5em', token: '--gap-icon' },
        { id: 'items', min: '0.5em', max: '0.75em', token: '--gap-items' },
        { id: 'groups', min: '1em', max: '1.5em', token: '--gap-groups' },
        { id: 'appSections', min: '1.5rem', max: '2.5rem', token: '' },
        { id: 'siteSections', min: '3rem', max: '5rem', token: '--section-gap' },
      ],
    },
    {
      id: 'rounding',
      rows: [
        { id: 'control', min: '0.25rem', max: '0.5rem', token: '--radius-control' },
        { id: 'field', min: '0.5rem', max: '0.75rem', token: '--radius-field' },
        { id: 'content', min: '0.625rem', max: '1rem', token: '--radius-content' },
        { id: 'dialog', min: '1rem', max: '1.5rem', token: '--radius-dialog' },
        { id: 'any', min: '0', max: '½ × height', token: '' },
      ],
    },
  ]

  let tab = $state(0)
  let segment = $state(0)
</script>

<div class="page">
  <PageHero title={$_('components.title')} subtitle={$_('components.subtitle')} accent="var(--nim-coral)" />

  <section class="block">
    <h2 class="title-lg">{$_('components.specimens.title')}</h2>
    <p class="text">{$_('components.specimens.text')}</p>
    <div class="panel specimens">
      <div class="row">
        <button class="btn primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" d="M12 5v14M5 12h14" /></svg>
          {$_('components.specimens.create')}
        </button>
        <button class="btn">{$_('components.specimens.cancel')}</button>
        <button class="icon-btn" aria-label={$_('components.specimens.more')}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></svg>
        </button>
        <span class="tag">{$_('components.specimens.tag')}</span>
      </div>
      <div class="row">
        <div class="pill-tabs" role="tablist">
          {#each [0, 1, 2] as i}
            <button role="tab" aria-selected={tab === i} class={['pill-tab', { on: tab === i }]} onclick={() => (tab = i)}>
              {$_(`components.specimens.tabs.${i}`)}
            </button>
          {/each}
        </div>
        <div class="pill-tabs">
          {#each [0, 1] as i}
            <button class={['pill-tab', { on: segment === i }]} aria-pressed={segment === i} onclick={() => (segment = i)}>
              {$_(`components.specimens.views.${i}`)}
            </button>
          {/each}
        </div>
      </div>
      <div class="row">
        <label class="field-label" for="specimen-field">{$_('components.specimens.label')}</label>
      </div>
      <div class="row">
        <input id="specimen-field" class="field" placeholder={$_('components.specimens.placeholder')} />
      </div>
      <ul class="rows">
        {#each [0, 1, 2] as i}
          <li><span class="row-dot"></span>{$_(`components.specimens.rows.${i}`)}</li>
        {/each}
      </ul>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('components.heights.title')}</h2>
    <p class="text">{$_('components.heights.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead><tr><th>{$_('components.table.token')}</th><th>{$_('components.table.value')}</th><th>{$_('components.table.usedBy')}</th></tr></thead>
        <tbody>
          {#each heights as row}
            <tr><td class="mono">{row.token}</td><td class="mono">{row.value}</td><td>{$_(`components.heights.items.${row.id}`)}</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('components.padding.title')}</h2>
    <p class="text">{$_('components.padding.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead><tr><th>{$_('components.table.token')}</th><th>{$_('components.table.value')}</th><th>{$_('components.table.usedBy')}</th></tr></thead>
        <tbody>
          {#each padding as row}
            <tr><td class="mono">{row.token}</td><td class="mono">{row.value}</td><td>{$_(`components.padding.items.${row.id}`)}</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('components.radius.title')}</h2>
    <p class="text">{$_('components.radius.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead><tr><th>{$_('components.table.token')}</th><th>{$_('components.table.value')}</th><th>{$_('components.table.usedBy')}</th></tr></thead>
        <tbody>
          {#each radii as row}
            <tr><td class="mono">{row.token}</td><td class="mono">{row.value}</td><td>{$_(`components.radius.items.${row.id}`)}</td></tr>
          {/each}
        </tbody>
      </table>
    </div>
    <div class="concentric">
      <div class="outer"><div class="inner"></div></div>
      <p class="small muted">{$_('components.radius.concentric')}</p>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('components.limits.title')}</h2>
    <p class="text">{$_('components.limits.intro')}</p>
    {#each limits as group}
      <h3 class="title-md limit-title">{$_(`components.limits.${group.id}.title`)}</h3>
      <div class="table-wrap">
        <table class="spec">
          <thead><tr><th>{$_('components.limits.what')}</th><th>{$_('components.limits.min')}</th><th>{$_('components.limits.max')}</th><th>{$_('components.table.token')}</th></tr></thead>
          <tbody>
            {#each group.rows as row}
              <tr><td>{$_(`components.limits.${group.id}.items.${row.id}`)}</td><td class="mono">{row.min}</td><td class="mono">{row.max}</td><td class="mono">{row.token}</td></tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/each}

    <div class="verdicts limit-examples">
      <Example verdict="do" title={$_('components.limits.examples.nav.do')} caption={$_('components.limits.examples.nav.doCaption')}>
        <div class="side">
          <span class="side-group">{$_('components.limits.labels.group')}</span>
          <span class="side-item on">{$_('components.limits.labels.overview')}</span>
          <span class="side-item">{$_('components.limits.labels.graph')}</span>
          <span class="side-item">{$_('components.limits.labels.sector')}</span>
        </div>
      </Example>
      <Example verdict="dont" title={$_('components.limits.examples.nav.dont')} caption={$_('components.limits.examples.nav.dontCaption')}>
        <div class="side bad">
          <span class="side-group">{$_('components.limits.labels.group')}</span>
          <span class="side-item on">{$_('components.limits.labels.overview')}</span>
          <span class="side-item">{$_('components.limits.labels.graph')}</span>
          <span class="side-item">{$_('components.limits.labels.sector')}</span>
        </div>
      </Example>

      <Example verdict="do" title={$_('components.limits.examples.padding.do')} caption={$_('components.limits.examples.padding.doCaption')}>
        <div class="pad-card">
          <strong>{$_('components.limits.labels.card')}</strong>
          <span class="muted">{$_('components.limits.labels.cardText')}</span>
          <div class="pad-actions"><span class="btn">{$_('components.specimens.cancel')}</span><span class="btn primary">{$_('components.specimens.create')}</span></div>
        </div>
      </Example>
      <Example verdict="dont" title={$_('components.limits.examples.padding.dont')} caption={$_('components.limits.examples.padding.dontCaption')}>
        <div class="pad-card bad">
          <strong>{$_('components.limits.labels.card')}</strong>
          <span class="muted">{$_('components.limits.labels.cardText')}</span>
          <div class="pad-actions"><span class="btn">{$_('components.specimens.cancel')}</span><span class="btn primary">{$_('components.specimens.create')}</span></div>
        </div>
      </Example>

      <Example verdict="do" title={$_('components.limits.examples.corner.do')} caption={$_('components.limits.examples.corner.doCaption')}>
        <div class="shell">
          <div class="shell-side"></div>
          <div class="shell-page">
            <div class="shell-header">{$_('components.limits.labels.page')}</div>
            <div class="shell-body"></div>
          </div>
        </div>
      </Example>
      <Example verdict="dont" title={$_('components.limits.examples.corner.dont')} caption={$_('components.limits.examples.corner.dontCaption')}>
        <div class="shell bad">
          <div class="shell-side"></div>
          <div class="shell-page">
            <div class="shell-header">{$_('components.limits.labels.page')}</div>
            <div class="shell-body"></div>
          </div>
        </div>
      </Example>
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('components.rulesTitle')}</h2>
    <div class="panel"><Rules key="components.rules" /></div>
  </section>
</div>

<style>
  .specimens {
    display: grid;
    gap: var(--gap-groups);
    font-size: 0.875rem;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--gap-items);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: var(--gap-icon);
    min-block-size: var(--control-sm);
    padding: var(--control-pad-y) var(--control-pad-x);
    border-radius: var(--radius-control);
    border: 1px solid var(--wire-strong);
    background: var(--content-background);
    font-weight: 500;
  }

  .btn.primary {
    border-color: transparent;
    background: var(--nim-coral);
    color: var(--nim-navy);
  }

  .btn svg,
  .icon-btn svg {
    inline-size: 1em;
    block-size: 1em;
  }

  .icon-btn {
    display: grid;
    place-items: center;
    inline-size: var(--control-sm);
    block-size: var(--control-sm);
    border-radius: 50%;
    background: var(--wire-fill);
  }

  .tag {
    display: inline-flex;
    align-items: center;
    block-size: 1.25rem;
    padding-inline: 0.5em;
    border-radius: var(--radius-control);
    background: color-mix(in srgb, var(--info-color) 16%, transparent);
    color: var(--info-color);
    font-size: 0.75rem;
    font-weight: 500;
  }

  .field-label {
    font-size: 0.8125rem;
    font-weight: 500;
  }

  .field {
    inline-size: min(100%, 20rem);
    min-block-size: var(--control-md);
    padding: var(--control-pad-y) var(--row-pad-x);
    border-radius: var(--radius-field);
    border: 1px solid var(--control-border-color);
    background: var(--content-background);
    font: inherit;
    color: inherit;
    text-overflow: ellipsis;
  }

  .field:focus-visible {
    outline: none;
    border-color: var(--info-color);
  }

  .rows {
    list-style: none;
    padding: 0;
    inline-size: min(100%, 20rem);
    border-radius: var(--radius-content);
    border: 1px solid var(--wire-fill);
    background: var(--content-background);
    overflow: hidden;
  }

  .rows li {
    display: flex;
    align-items: center;
    gap: var(--gap-icon);
    min-block-size: var(--control-md);
    padding-inline: var(--row-pad-x);
    border-block-end: 1px solid var(--wire-fill);
  }

  .rows li:last-child {
    border-block-end: 0;
  }

  .row-dot {
    inline-size: 0.5rem;
    block-size: 0.5rem;
    border-radius: 50%;
    background: var(--nim-coral);
  }

  .limit-title {
    margin-block: 1.5rem 0.75rem;
  }

  .limit-examples {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 26rem), 1fr));
    margin-block-start: 1.5rem;
  }

  .side {
    display: grid;
    gap: 0.125rem;
    inline-size: min(100%, 13rem);
    padding: var(--gap-items);
    border: 1px solid var(--content-border-color);
    border-radius: var(--radius-content);
    background: var(--content-background);
  }

  .side-group {
    padding: 0.5em var(--row-pad-x) 0.25em;
    color: var(--text-muted-color);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .side-item {
    display: flex;
    align-items: center;
    min-block-size: var(--control-md);
    padding-inline: var(--row-pad-x);
    border-radius: var(--radius-control);
    color: var(--text-muted-color);
    font-size: 0.875rem;
    font-weight: 600;
  }

  .side-item.on {
    background: var(--selector-bg);
    color: var(--selector-color);
  }

  .side.bad {
    padding: 0;
    border-radius: 0;
  }

  .side.bad .side-group {
    padding-inline: 0.25rem;
  }

  .side.bad .side-item {
    min-block-size: 2.75rem;
    padding-inline: 1.5rem;
    border-radius: 0;
    font-size: 1.0625rem;
  }

  .side.bad .side-item.on {
    background: #e4e4e7;
    color: #ffffff;
  }

  .pad-card {
    display: grid;
    gap: var(--gap-items);
    inline-size: min(100%, 18rem);
    padding: var(--container-pad);
    border: 1px solid var(--content-border-color);
    border-radius: var(--radius-content);
    background: var(--content-background);
    font-size: 0.875rem;
  }

  .pad-actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--gap-items);
    margin-block-start: var(--gap-items);
  }

  .pad-card.bad {
    gap: 0;
    padding: 0.125rem 1.75rem 0.25rem 0.25rem;
  }

  .pad-card.bad .pad-actions {
    gap: 0.125rem;
    margin-block-start: 0;
  }

  .shell {
    display: grid;
    grid-template-columns: 4rem 1fr;
    block-size: 9rem;
    padding-block-start: 0.5rem;
    border-radius: var(--radius-content);
    background: var(--wire-fill);
    overflow: hidden;
  }

  .shell-page {
    display: grid;
    grid-template-rows: auto 1fr;
    border-start-start-radius: var(--radius-content);
    background: var(--content-background);
    overflow: hidden;
  }

  .shell-header {
    padding: 0.5rem var(--row-pad-x);
    border-block-end: 1px solid var(--content-border-color);
    background: var(--highlight-background);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .shell.bad .shell-page {
    background: #3a2a28;
    overflow: visible;
  }

  .shell.bad .shell-header {
    margin: 0.375rem 0 0 0.625rem;
    background: var(--content-background);
  }

  .shell.bad .shell-body {
    background: var(--content-background);
  }

  .concentric {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.5rem;
  }

  .outer {
    --outer: 1.5rem;
    --inset: 0.5rem;
    inline-size: 9rem;
    block-size: 6rem;
    padding: var(--inset);
    border-radius: var(--outer);
    background: var(--wire-fill);
  }

  .inner {
    block-size: 100%;
    border-radius: calc(var(--outer) - var(--inset));
    background: var(--nim-coral);
  }
</style>
