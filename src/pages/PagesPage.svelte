<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import Example from '@components/Example.svelte'
  import Rules from '@components/Rules.svelte'
</script>

{#snippet header(actions: string[], tabs = false, view = false)}
  <div class="wf-header">
    <div class="wf-slot title">
      <div class="wf-title" style="inline-size: 7rem"></div>
      <div class="wf-line" style="--w: 4.5rem"></div>
    </div>
    <div class="wf-slot actions">
      {#each actions as action, i (action)}
        <span class={['wf-btn', { 'primary': i === actions.length - 1 }]}>{action}</span>
      {/each}
      <span class="wf-btn round">⋯</span>
    </div>
    {#if tabs}
      <div class="wf-slot content">
        <span class="wf-pills">
          <span class="wf-pill on">{$_('layout.labels.tab')} 1</span>
          <span class="wf-pill">{$_('layout.labels.tab')} 2</span>
        </span>
      </div>
    {/if}
    {#if view}
      <div class="wf-slot view">
        <span class="wf-btn">{$_('layout.labels.search')}</span>
        <span class="wf-btn">{$_('layout.labels.view')}</span>
      </div>
    {/if}
  </div>
{/snippet}

<div class="page">
  <PageHero title={$_('pages.title')} subtitle={$_('pages.subtitle')} accent="var(--nim-coral)" />

  <section class="block">
    <p class="text">{$_('pages.intro')}</p>
    <div class="panel"><Rules key="pages.shared" /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('pages.list.title')}</h2>
    <p class="text">{$_('pages.list.text')}</p>
    <Example title={$_('pages.list.title')} caption={$_('layout.resize')}>
      <div class="wf">
        {@render header([$_('pages.labels.create')], true, true)}
        <div class="wf-grid">
          {#each [0, 1, 2, 3, 4, 5] as i (i)}
            <div class="wf-box"><div class="wf-title" style="inline-size: 60%"></div><div class="wf-line"></div><div class="wf-line" style="--w: 45%"></div></div>
          {/each}
        </div>
      </div>
    </Example>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('pages.table.title')}</h2>
    <p class="text">{$_('pages.table.text')}</p>
    <Example title={$_('pages.table.title')} caption={$_('layout.resize')}>
      <div class="wf" style="--wf-gap: 0">
        {@render header([$_('pages.labels.create')], false, true)}
        <div class="wf-table" style="border-radius: 0; border-inline: 0">
          {#each [0, 1, 2, 3, 4] as i (i)}
            <div class="wf-row">
              <div class="wf-line" style="--w: 25%"></div>
              <div class="wf-line" style="--w: 35%"></div>
              <div class="wf-line wf-fill"></div>
            </div>
          {/each}
        </div>
      </div>
    </Example>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('pages.detail.title')}</h2>
    <p class="text">{$_('pages.detail.text')}</p>
    <Example title={$_('pages.detail.title')} caption={$_('layout.resize')}>
      <div class="wf">
        {@render header([$_('pages.labels.edit')], true)}
        {#each [0, 1] as i (i)}
          <div class="wf">
            <div class="wf-title"></div>
            <div class="wf-divider"></div>
            <div class="wf-row"><div class="wf-line" style="--w: 28%"></div><div class="wf-line wf-fill"></div></div>
            <div class="wf-row"><div class="wf-line" style="--w: 28%"></div><div class="wf-line wf-fill"></div></div>
          </div>
        {/each}
      </div>
    </Example>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('pages.create.title')}</h2>
    <p class="text">{$_('pages.create.text')}</p>
    <Example title={$_('pages.create.title')} caption={$_('layout.resize')}>
      <div class="wf">
        {@render header([$_('pages.labels.cancel'), $_('pages.labels.save')])}
        <div class="wf">
          <div class="wf-title"></div>
          <div class="wf-divider"></div>
          {#each [0, 1, 2] as i (i)}
            <div class="wf" style="--wf-gap: 0.25rem">
              <div class="wf-line" style="--w: 6rem"></div>
              <div class="wf-box"></div>
            </div>
          {/each}
        </div>
      </div>
    </Example>
  </section>

  <section>
    <h2 class="title-lg">{$_('pages.dialog.title')}</h2>
    <p class="text">{$_('pages.dialog.text')}</p>
    <Example title={$_('pages.dialog.title')}>
      <div class="wf-overlay">
        <div class="wf-box glass" style="padding: 1rem; border-radius: var(--mar-radius-dialog)">
          <div class="wf-title"></div>
          <div class="wf" style="--wf-gap: 0.25rem">
            <div class="wf-line" style="--w: 5rem"></div>
            <div class="wf-box"></div>
          </div>
          <div class="wf-row" style="justify-content: end">
            <span class="wf-btn">{$_('pages.labels.cancel')}</span>
            <span class="wf-btn primary">{$_('pages.labels.confirm')}</span>
          </div>
        </div>
      </div>
    </Example>
  </section>
</div>
