<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import Rules from '@components/Rules.svelte'

  const frameworks = [
    { id: 'svelte', rank: 'first' },
    { id: 'vue', rank: 'first' },
    { id: 'html', rank: 'first' },
    { id: 'react', rank: 'last' },
  ]

  const packages = [
    { name: '@nimling/components-nimtech', id: 'mar' },
    { name: '@nimling/marblocks', id: 'marblocks' },
    { name: '@nimling/nimquery', id: 'nimquery' },
    { name: 'sly-svelte-location-router', id: 'router' },
    { name: 'svelte-i18n', id: 'svelteI18n' },
    { name: 'vue-router', id: 'vueRouter' },
    { name: 'vue-i18n', id: 'vueI18n' },
    { name: 'vite', id: 'vite' },
    { name: 'typescript', id: 'typescript' },
    { name: 'pnpm', id: 'pnpm' },
  ]

  const avoid = ['tailwind', 'react', 'uiKits', 'cssInJs', 'npm']
</script>

<div class="page">
  <PageHero title={$_('stack.title')} subtitle={$_('stack.subtitle')} accent="var(--nim-indigo)" />

  <section class="block">
    <h2 class="title-lg">{$_('stack.frameworks.title')}</h2>
    <p class="text">{$_('stack.frameworks.text')}</p>
    <div class="grid">
      {#each frameworks as fw}
        <div class={['panel framework', { 'last': fw.rank === 'last' }]}>
          <span class="overline">{$_(`stack.frameworks.rank.${fw.rank}`)}</span>
          <h3 class="title-md">{$_(`stack.frameworks.items.${fw.id}.name`)}</h3>
          <p class="small muted">{$_(`stack.frameworks.items.${fw.id}.text`)}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('stack.never.title')}</h2>
    <div class="never">
      <p class="never-head">{$_('stack.never.head')}</p>
      <p class="muted">{$_('stack.never.text')}</p>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('stack.use.title')}</h2>
    <p class="text">{$_('stack.use.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead>
          <tr>
            <th>{$_('stack.use.package')}</th>
            <th>{$_('stack.use.for')}</th>
          </tr>
        </thead>
        <tbody>
          {#each packages as pkg}
            <tr>
              <td class="mono">{pkg.name}</td>
              <td>{$_(`stack.use.items.${pkg.id}`)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('stack.avoid.title')}</h2>
    <div class="table-wrap">
      <table class="spec">
        <thead>
          <tr>
            <th>{$_('stack.avoid.what')}</th>
            <th>{$_('stack.avoid.instead')}</th>
          </tr>
        </thead>
        <tbody>
          {#each avoid as id}
            <tr>
              <td>{$_(`stack.avoid.items.${id}.what`)}</td>
              <td>{$_(`stack.avoid.items.${id}.instead`)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('stack.css.title')}</h2>
    <div class="panel"><Rules key="stack.css.rules" dot="var(--nim-indigo)" /></div>
  </section>
</div>

<style>
  .framework {
    display: grid;
    align-content: start;
    gap: 0.25rem;
  }

  .framework .title-md {
    margin: 0.25rem 0 0.25rem;
  }

  .framework.last {
    background: transparent;
    border: 1px dashed var(--mar-content-border-color);
  }

  .never {
    display: grid;
    gap: 0.5rem;
    padding: clamp(1.25rem, 3vw, 2rem);
    border-radius: var(--mar-radius-content);
    border: 1px solid color-mix(in srgb, var(--mar-danger-color) 40%, transparent);
    background: color-mix(in srgb, var(--mar-danger-color) 8%, var(--mar-content-background));
  }

  .never-head {
    font-family: var(--nim-font-title);
    font-weight: 600;
    font-size: var(--nim-title-md);
  }
</style>
