<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import Rules from '@components/Rules.svelte'

  const heights = [
    { token: '--mar-control-xs', value: '1.5rem / 24px', id: 'xs' },
    { token: '--mar-control-sm', value: '1.75rem / 28px', id: 'sm' },
    { token: '--mar-control-md', value: '2rem / 32px', id: 'md' },
    { token: '--mar-control-lg', value: '2.25rem / 36px', id: 'lg' },
    { token: '--mar-control-touch', value: '3rem / 48px', id: 'touch' },
  ]

  const padding = [
    { token: '--mar-control-pad-y / -x', value: '0.25em / 0.6667em', id: 'control' },
    { token: '--mar-row-pad-x', value: '0.75em', id: 'row' },
    { token: '--mar-container-pad', value: '1.5em', id: 'container' },
    { token: '--mar-gap-icon', value: '0.5em', id: 'gapIcon' },
    { token: '--mar-gap-items', value: '0.5em', id: 'gapItems' },
    { token: '--mar-gap-groups', value: '1em', id: 'gapGroups' },
  ]

  const radii = [
    { token: '--mar-radius-control', value: '0.375rem / 6px', id: 'control' },
    { token: '--mar-radius-field', value: '0.625rem / 10px', id: 'field' },
    { token: '--mar-radius-content', value: '0.75rem / 12px', id: 'content' },
    { token: '--mar-radius-dialog', value: '1.25rem / 20px', id: 'dialog' },
    { token: '--mar-radius-full', value: '999em', id: 'full' },
  ]

  let tab = $state(0)
  let segment = $state(0)
</script>

<div class="page">
  <PageHero title={$_('components.title')} subtitle={$_('components.subtitle')} accent="var(--nim-coral)" />

  <section class="block">
    <h2 class="title-lg">{$_('components.source.title')}</h2>
    <p class="text">{$_('components.source.text')}</p>
  </section>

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
        <div class="track" role="tablist">
          {#each [0, 1, 2] as i}
            <button role="tab" aria-selected={tab === i} class={['seg', { 'on': tab === i }]} onclick={() => (tab = i)}>
              {$_(`components.specimens.tabs.${i}`)}
            </button>
          {/each}
        </div>
        <div class="track round">
          {#each [0, 1] as i}
            <button class={['seg', { 'on': segment === i }]} aria-pressed={segment === i} onclick={() => (segment = i)}>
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
    <h2 class="title-lg">{$_('components.rulesTitle')}</h2>
    <div class="panel"><Rules key="components.rules" /></div>
  </section>

  <section>
    <h2 class="title-lg">{$_('components.drift.title')}</h2>
    <p class="text">{$_('components.drift.text')}</p>
    <div class="panel"><Rules key="components.drift.items" dot="var(--nim-indigo)" /></div>
  </section>
</div>

<style>
  .specimens {
    display: grid;
    gap: var(--mar-gap-groups);
    font-size: 0.875rem;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--mar-gap-items);
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: var(--mar-gap-icon);
    min-block-size: var(--mar-control-sm);
    padding: var(--mar-control-pad-y) var(--mar-control-pad-x);
    border-radius: var(--mar-radius-control);
    border: 1px solid var(--mar-wire-strong);
    background: var(--mar-content-background);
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
    inline-size: var(--mar-control-sm);
    block-size: var(--mar-control-sm);
    border-radius: 50%;
    background: var(--mar-wire-fill);
  }

  .tag {
    display: inline-flex;
    align-items: center;
    block-size: 1.25rem;
    padding-inline: 0.5em;
    border-radius: var(--mar-radius-control);
    background: color-mix(in srgb, var(--mar-info-color) 16%, transparent);
    color: var(--mar-info-color);
    font-size: 0.75rem;
    font-weight: 500;
  }

  .track {
    display: inline-flex;
    gap: 0.125rem;
    padding: var(--mar-track-inset);
    border-radius: var(--mar-radius-field);
    background: var(--mar-wire-fill);
  }

  .seg {
    min-block-size: var(--mar-control-xs);
    padding: var(--mar-control-pad-y) var(--mar-control-pad-x);
    border-radius: calc(var(--mar-radius-field) - var(--mar-track-inset));
    font-weight: 500;
    color: var(--mar-text-muted-color);
  }

  .seg.on {
    background: var(--mar-content-background);
    color: var(--mar-text-color);
  }

  .track.round,
  .track.round .seg {
    border-radius: var(--mar-radius-full);
  }

  .field-label {
    font-size: 0.8125rem;
    font-weight: 500;
  }

  .field {
    inline-size: min(100%, 20rem);
    min-block-size: var(--mar-control-md);
    padding: var(--mar-control-pad-y) var(--mar-row-pad-x);
    border-radius: var(--mar-radius-field);
    border: 1px solid var(--mar-wire-strong);
    background: var(--mar-content-background);
    font: inherit;
    color: inherit;
  }

  .rows {
    list-style: none;
    padding: 0;
    inline-size: min(100%, 20rem);
    border-radius: var(--mar-radius-content);
    border: 1px solid var(--mar-wire-fill);
    background: var(--mar-content-background);
    overflow: hidden;
  }

  .rows li {
    display: flex;
    align-items: center;
    gap: var(--mar-gap-icon);
    min-block-size: var(--mar-control-md);
    padding-inline: var(--mar-row-pad-x);
    border-block-end: 1px solid var(--mar-wire-fill);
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
    background: var(--mar-wire-fill);
  }

  .inner {
    block-size: 100%;
    border-radius: calc(var(--outer) - var(--inset));
    background: var(--nim-coral);
  }
</style>
