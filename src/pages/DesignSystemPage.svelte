<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import NimMark from '@components/NimMark.svelte'
  import OrganicStatement from '@components/OrganicStatement.svelte'
  import WaveDivider from '@components/WaveDivider.svelte'
  import { navGroups } from '@lib/nav'
</script>

<div class="page">
  <PageHero title={$_('overview.title')} subtitle={$_('overview.subtitle')} accent="var(--nim-coral)" />

  <section class="block intro">
    <div>
      <h2 class="title-lg">{$_('overview.brand.title')}</h2>
      <p class="text">{$_('overview.brand.p1')}</p>
      <p class="text">{$_('overview.brand.p2')}</p>
    </div>
    <div class="logo-panel">
      <NimMark class="logo-mark" />
      <span>nimtech</span>
    </div>
  </section>

  <OrganicStatement
    title={$_('overview.statement.title')}
    quote={$_('overview.statement.quote')}
    value="1"
    label={$_('overview.statement.label')}
  />

  <WaveDivider />

  {#each navGroups as group}
    <section class="block">
      <h2 class="title-lg">{$_(`nav.${group.key}`)}</h2>
      <p class="text">{$_(`overview.groups.${group.key}`)}</p>
      <div class="grid">
        {#each group.links as link}
          <a class="tile" href={link.path}>
            <span class="tile-dot {group.key}"></span>
            <h3 class="title-md">{$_(`nav.${link.key}`)}</h3>
            <p class="small muted">{$_(`overview.tiles.${link.key}`)}</p>
          </a>
        {/each}
      </div>
    </section>
  {/each}

  <WaveDivider waveColor="var(--nim-indigo)" />

  <section class="principles">
    <div>
      <h2 class="title-lg">{$_('overview.principles.title')}</h2>
      <p>{$_('overview.principles.text')}</p>
    </div>
    <div class="chips-row">
      <span class="pill coral">{$_('overview.principles.clarity')}</span>
      <span class="pill indigo">{$_('overview.principles.consistency')}</span>
      <span class="pill plain">{$_('overview.principles.purpose')}</span>
    </div>
  </section>
</div>

<style>
  .intro {
    display: grid;
    gap: 3rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
    align-items: center;
  }

  .logo-panel {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.25rem;
    padding: 2.5rem;
    border-radius: var(--mar-radius-stage);
    background: var(--mar-stage-dark);
    color: #ffffff;
    font-family: var(--nim-font-title);
    font-weight: 600;
    font-size: 1.875rem;
    letter-spacing: 0.03em;
  }

  .logo-panel :global(.logo-mark) {
    block-size: 3.5rem;
    inline-size: auto;
  }

  .tile {
    display: grid;
    align-content: start;
    gap: 0.25rem;
    padding: 2rem;
    border-radius: var(--mar-radius-content);
    background: var(--mar-highlight-background);
    text-decoration: none;
    transition: transform 200ms ease, box-shadow 200ms ease;
  }

  .tile:hover {
    transform: translateY(-0.25rem);
    box-shadow: var(--glass-shadow);
  }

  .tile .title-md {
    margin: 0;
  }

  .tile-dot {
    inline-size: 0.625rem;
    block-size: 0.625rem;
    border-radius: 50%;
    margin-block-end: 1rem;
    background: var(--nim-coral);
  }

  .tile-dot.build {
    background: var(--nim-indigo);
  }

  .principles {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem 3rem;
    padding: clamp(2rem, 4vw, 3rem);
    border-radius: var(--mar-radius-stage);
    background: var(--mar-stage-dark);
    color: color-mix(in srgb, #ffffff 65%, transparent);
  }

  .principles > div {
    flex: 1 1 22rem;
  }

  .principles .title-lg {
    color: #ffffff;
    margin-block-end: 0.75rem;
  }

  .chips-row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  .pill.coral {
    background: color-mix(in srgb, var(--nim-coral) 20%, transparent);
    color: var(--nim-coral);
  }

  .pill.indigo {
    background: color-mix(in srgb, var(--nim-indigo) 25%, transparent);
    color: color-mix(in srgb, var(--nim-indigo) 60%, #ffffff);
  }

  .pill.plain {
    background: color-mix(in srgb, #ffffff 10%, transparent);
    color: #ffffff;
  }
</style>
