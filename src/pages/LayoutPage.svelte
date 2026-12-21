<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import CodeBlock from '@components/CodeBlock.svelte'
  import Example from '@components/Example.svelte'
  import Rules from '@components/Rules.svelte'

  const containerQuery = `.frame {
  container-type: inline-size;
}

.header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
}

@container (max-width: 30rem) {
  .header {
    grid-template-columns: 1fr;
  }
}`

  const collapse = `.fold {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--mar-collapse-duration) var(--mar-collapse-ease);
}

.fold.open {
  grid-template-rows: 1fr;
}

.fold > * {
  overflow: hidden;
}`

  let open = $state(true)
</script>

<div class="page">
  <PageHero title={$_('layout.title')} subtitle={$_('layout.subtitle')} accent="var(--nim-indigo)" />

  <section class="block">
    <h2 class="title-lg">{$_('layout.sidebars.title')}</h2>
    <p class="text">{$_('layout.sidebars.text')}</p>
    <Example title={$_('layout.sidebars.example')} caption={$_('layout.resize')}>
      <div class="wf-shell with-panel">
        <div class="wf-side">
          <span class="wf-label">{$_('layout.labels.navigation')}</span>
          <div class="wf-line" style="--w: 80%"></div>
          <div class="wf-box accent"><div class="wf-line" style="--w: 60%"></div></div>
          <div class="wf-line" style="--w: 70%"></div>
          <div class="wf-line" style="--w: 50%"></div>
        </div>
        <div class="wf-main">
          <span class="wf-label">{$_('layout.labels.page')}</span>
          <div class="wf-title"></div>
          <div class="wf-box tone"><div class="wf-line"></div><div class="wf-line" style="--w: 70%"></div></div>
          <div class="wf-box tone"><div class="wf-line" style="--w: 85%"></div></div>
        </div>
        <div class="wf-side end">
          <span class="wf-label">{$_('layout.labels.sidePanel')}</span>
          <div class="wf-box info"><div class="wf-line" style="--w: 70%"></div><div class="wf-line" style="--w: 50%"></div></div>
        </div>
      </div>
    </Example>
    <div class="panel after"><Rules key="layout.sidebars.rules" dot="var(--nim-indigo)" /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('layout.header.title')}</h2>
    <p class="text">{$_('layout.header.text')}</p>
    <Example title={$_('layout.header.example')} caption={$_('layout.resize')}>
      <div class="wf">
        <div class="wf-header">
          <div class="wf-slot title marked">
            <span class="wf-label">{$_('layout.labels.title')}</span>
            <div class="wf-title" style="inline-size: 8rem"></div>
            <div class="wf-line" style="--w: 5rem"></div>
          </div>
          <div class="wf-slot actions marked">
            <span class="wf-btn">{$_('layout.labels.secondary')}</span>
            <span class="wf-btn primary">{$_('layout.labels.primary')}</span>
            <span class="wf-btn round">⋯</span>
          </div>
          <div class="wf-slot content marked">
            <span class="wf-pills">
              <span class="wf-pill on">{$_('layout.labels.tab')} 1</span>
              <span class="wf-pill">{$_('layout.labels.tab')} 2</span>
              <span class="wf-pill">{$_('layout.labels.tab')} 3</span>
            </span>
          </div>
          <div class="wf-slot view marked">
            <span class="wf-btn">{$_('layout.labels.search')}</span>
            <span class="wf-btn">{$_('layout.labels.view')}</span>
          </div>
        </div>
        <div class="wf-box tone"><div class="wf-line"></div><div class="wf-line" style="--w: 60%"></div></div>
      </div>
    </Example>
    <div class="panel after"><Rules key="layout.header.rules" dot="var(--nim-indigo)" /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('layout.tabs.title')}</h2>
    <p class="text">{$_('layout.tabs.text')}</p>
    <div class="verdicts">
      <Example verdict="do" title={$_('layout.tabs.do')}>
        <div class="wf">
          <div class="wf-row split">
            <div class="wf-title"></div>
            <span class="wf-btn primary">{$_('layout.labels.primary')}</span>
          </div>
          <span class="wf-pills" style="justify-self: start">
            <span class="wf-pill on">{$_('layout.labels.tab')} 1</span>
            <span class="wf-pill">{$_('layout.labels.tab')} 2</span>
          </span>
          <div class="wf-box tone"><div class="wf-line"></div><div class="wf-line" style="--w: 70%"></div></div>
        </div>
      </Example>
      <Example verdict="dont" title={$_('layout.tabs.dont')}>
        <div class="wf">
          <div class="wf-row split">
            <div class="wf-title"></div>
            <span class="wf-btn primary">{$_('layout.labels.primary')}</span>
          </div>
          <div class="wf-box bad">
            <span class="wf-pills" style="justify-self: start">
              <span class="wf-pill on">{$_('layout.labels.tab')} 1</span>
              <span class="wf-pill">{$_('layout.labels.tab')} 2</span>
            </span>
            <div class="wf-box">
              <span class="wf-pills" style="justify-self: start">
                <span class="wf-pill on">A</span>
                <span class="wf-pill">B</span>
              </span>
              <div class="wf-line"></div>
            </div>
          </div>
        </div>
      </Example>
    </div>
    <div class="panel after"><Rules key="layout.tabs.rules" dot="var(--nim-indigo)" /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('layout.cards.title')}</h2>
    <p class="text">{$_('layout.cards.text')}</p>
    <div class="verdicts">
      <Example verdict="do" title={$_('layout.cards.section')}>
        <div class="wf">
          {#each [0, 1] as i (i)}
            <div class="wf" style="--wf-gap: 0.375rem">
              <div class="wf-row split">
                <div class="wf-title"></div>
                <span class="wf-btn round">?</span>
              </div>
              <div class="wf-line" style="--w: 55%"></div>
              <div class="wf-divider"></div>
              <div class="wf-row"><div class="wf-line" style="--w: 30%"></div><div class="wf-line wf-fill"></div></div>
              <div class="wf-row"><div class="wf-line" style="--w: 30%"></div><div class="wf-line wf-fill"></div></div>
            </div>
          {/each}
        </div>
      </Example>
      <Example verdict="do" title={$_('layout.cards.group')}>
        <div class="wf">
          <div class="wf-row split">
            <div class="wf-row"><div class="wf-title" style="inline-size: 6rem"></div><span class="wf-pill on">4</span></div>
            <span class="wf-btn">{$_('layout.labels.view')}</span>
          </div>
          <div class="wf-grid">
            {#each [0, 1, 2, 3] as i (i)}
              <div class="wf-box"><div class="wf-title" style="inline-size: 60%"></div><div class="wf-line"></div><div class="wf-line" style="--w: 50%"></div></div>
            {/each}
          </div>
        </div>
      </Example>
      <Example verdict="do" title={$_('layout.cards.unit')}>
        <div class="wf unit">
          <div class="wf-box">
            <div class="wf-title"></div>
            <div class="wf-row split"><div class="wf-line" style="--w: 40%"></div><div class="wf-line" style="--w: 15%"></div></div>
            <div class="wf-row split"><div class="wf-line" style="--w: 50%"></div><div class="wf-line" style="--w: 15%"></div></div>
            <div class="wf-divider"></div>
            <div class="wf-row split"><div class="wf-title" style="inline-size: 25%"></div><span class="wf-btn primary">{$_('layout.labels.primary')}</span></div>
          </div>
          <div class="wf-box info" style="min-block-size: 0">
            <div class="wf-title" style="inline-size: 45%"></div>
            <div class="wf-line" style="--w: 70%"></div>
          </div>
        </div>
      </Example>
      <Example verdict="do" title={$_('layout.cards.inside')}>
        <div class="wf-box">
          {#each [0, 1] as i (i)}
            <div class="wf" style="--wf-gap: 0.375rem">
              <div class="wf-title" style="inline-size: 45%"></div>
              <div class="wf-divider"></div>
              <div class="wf-row"><div class="wf-line" style="--w: 30%"></div><div class="wf-line wf-fill"></div></div>
            </div>
          {/each}
        </div>
      </Example>
      <Example verdict="dont" title={$_('layout.cards.dontNest')}>
        <div class="wf-box bad">
          <div class="wf-title"></div>
          <div class="wf-box"><div class="wf-line"></div><div class="wf-box"><div class="wf-line" style="--w: 60%"></div></div></div>
        </div>
      </Example>
      <Example verdict="dont" title={$_('layout.cards.dontRows')}>
        <div class="wf">
          {#each [0, 1, 2] as i (i)}
            <div class="wf-box bad"><div class="wf-line" style="--w: 70%"></div></div>
          {/each}
        </div>
      </Example>
    </div>
    <div class="panel after"><Rules key="layout.cards.rules" dot="var(--nim-indigo)" /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('layout.nesting.title')}</h2>
    <p class="text">{$_('layout.nesting.text')}</p>
    <Example title={$_('layout.nesting.example')}>
      <div class="wf-box tone">
        <span class="wf-label">1 · {$_('layout.labels.page')}</span>
        <div class="wf-box">
          <span class="wf-label">2 · {$_('layout.labels.section')}</span>
          <div class="wf-box tone">
            <span class="wf-label">3 · {$_('layout.labels.card')}</span>
            <div class="wf-row"><span class="wf-label">{$_('layout.labels.row')}</span><div class="wf-line wf-fill"></div></div>
            <div class="wf-divider"></div>
            <div class="wf-row"><span class="wf-label">{$_('layout.labels.row')}</span><div class="wf-line wf-fill"></div></div>
          </div>
        </div>
      </div>
    </Example>
    <div class="panel after"><Rules key="layout.nesting.rules" dot="var(--nim-indigo)" /></div>
  </section>

  <section>
    <h2 class="title-lg">{$_('layout.css.title')}</h2>
    <p class="text">{$_('layout.css.text')}</p>
    <div class="code-split">
      <CodeBlock code={containerQuery} lang="css" />
      <div class="stack">
        <CodeBlock code={collapse} lang="css" />
        <div class="panel">
          <button class="chip" aria-expanded={open} onclick={() => (open = !open)}>{$_('layout.css.toggle')}</button>
          <div class={['fold', { open }]}>
            <p class="small muted fold-body">{$_('layout.css.folded')}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="panel after"><Rules key="layout.css.rules" dot="var(--nim-indigo)" /></div>
  </section>
</div>

<style>
  .after {
    margin-block-start: 1.5rem;
  }

  .unit {
    max-inline-size: 22rem;
  }

  .code-split {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
    align-items: start;
  }

  .stack {
    display: grid;
    gap: 1.5rem;
  }

  .fold {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows var(--mar-collapse-duration) var(--mar-collapse-ease);
  }

  .fold.open {
    grid-template-rows: 1fr;
  }

  .fold-body {
    overflow: hidden;
    padding-block-start: 0.75rem;
  }

  .fold:not(.open) .fold-body {
    padding-block-start: 0;
  }
</style>
