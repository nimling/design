<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import Example from '@components/Example.svelte'
  import Rules from '@components/Rules.svelte'
</script>

<div class="page">
  <PageHero title={$_('apps.title')} subtitle={$_('apps.subtitle')} accent="var(--nim-coral)" />

  <section class="block">
    <h2 class="title-lg">{$_('apps.kinds.title')}</h2>
    <p class="text">{$_('apps.kinds.text')}</p>
    <div class="grid wide">
      <div class="panel">
        <h3 class="title-md">{$_('apps.kinds.app.title')}</h3>
        <Rules key="apps.kinds.app.rules" />
      </div>
      <div class="panel">
        <h3 class="title-md">{$_('apps.kinds.site.title')}</h3>
        <Rules key="apps.kinds.site.rules" dot="var(--nim-indigo)" />
      </div>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('apps.desktop.title')}</h2>
    <p class="text">{$_('apps.desktop.text')}</p>
    <Example title={$_('apps.desktop.example')} caption={$_('layout.resize')}>
      <div class="wf-shell">
        <div class="wf-side">
          <div class="wf-title" style="inline-size: 60%"></div>
          <div class="wf-box accent"><div class="wf-line" style="--w: 60%"></div></div>
          <div class="wf-line" style="--w: 70%"></div>
          <div class="wf-line" style="--w: 55%"></div>
          <div class="wf-line" style="--w: 65%"></div>
        </div>
        <div class="wf-main">
          <div class="wf-header" style="padding: 0 0 0.5rem">
            <div class="wf-slot title"><div class="wf-title" style="inline-size: 7rem"></div></div>
            <div class="wf-slot actions"><span class="wf-btn primary">{$_('pages.labels.create')}</span><span class="wf-btn round">⋯</span></div>
          </div>
          <div class="wf-box tone"><div class="wf-line"></div><div class="wf-line" style="--w: 70%"></div></div>
          <div class="wf-box tone"><div class="wf-line" style="--w: 80%"></div></div>
        </div>
      </div>
    </Example>
    <div class="panel after"><Rules key="apps.desktop.rules" /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('apps.mobile.title')}</h2>
    <p class="text">{$_('apps.mobile.text')}</p>
    <div class="mobile">
      <Example title={$_('apps.mobile.example')}>
        <div class="wf-phone">
          <div class="wf-phone-top">
            <span class="wf-btn round">☰</span>
            <span class="wf-btn round">⋯</span>
          </div>
          <div class="wf-phone-body">
            <div class="wf-title"></div>
            <div class="wf-box tone"><div class="wf-line"></div><div class="wf-line" style="--w: 60%"></div></div>
            <div class="wf-box tone"><div class="wf-line" style="--w: 80%"></div></div>
            <div class="wf-box tone"><div class="wf-line" style="--w: 70%"></div></div>
          </div>
          <div class="wf-phone-bar wf-box glass">
            <span class="wf-btn round"></span>
            <span class="wf-btn round"></span>
            <span class="wf-btn round"></span>
            <span class="wf-btn primary">+</span>
          </div>
        </div>
      </Example>
      <div class="panel"><Rules key="apps.mobile.rules" /></div>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('apps.signin.title')}</h2>
    <p class="text">{$_('apps.signin.text')}</p>
    <div class="mobile">
      <Example title={$_('apps.signin.example')}>
        <div class="wf" style="max-inline-size: 18rem; margin-inline: auto">
          <div class="wf-title" style="justify-self: center"></div>
          <div class="wf-box" style="padding: 1rem">
            <div class="wf-title"></div>
            <div class="wf-line" style="--w: 80%"></div>
            <div class="wf-table">
              {#each [0, 1, 2] as i (i)}
                <div class="wf-row split"><div class="wf-line" style="--w: 55%"></div><span>›</span></div>
              {/each}
            </div>
          </div>
          <div class="wf-box info" style="min-block-size: 0">
            <div class="wf-title" style="inline-size: 50%"></div>
            <div class="wf-line" style="--w: 75%"></div>
          </div>
        </div>
      </Example>
      <div class="panel"><Rules key="apps.signin.rules" /></div>
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('apps.describe.title')}</h2>
    <p class="text">{$_('apps.describe.text')}</p>
    <div class="panel"><Rules key="apps.describe.rules" dot="var(--nim-indigo)" /></div>
  </section>
</div>

<style>
  .after {
    margin-block-start: 1.5rem;
  }

  .mobile {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
    align-items: start;
  }
</style>
