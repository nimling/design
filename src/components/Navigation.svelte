<script lang="ts">
  import { currentRoute, matchPath } from 'sly-svelte-location-router'
  import { _ } from 'svelte-i18n'
  import Menu from '@components/Menu.svelte'
  import AnimatedMark from '@components/AnimatedMark.svelte'
  import LanguageSelect from '@components/LanguageSelect.svelte'
  import ThemeToggle from '@components/ThemeToggle.svelte'
  import { navGroups } from '@lib/nav'

  let mobileOpen = $state(false)
  let plays = $state(0)

  const isActive = (path: string) => matchPath($currentRoute.path, path)
  const groupActive = (paths: string[]) => paths.some(isActive)
  const overviewActive = $derived(
    $currentRoute.path === '/' || isActive('/design-system'),
  )
</script>

<nav class="nav">
  <div class="bar">
    <a class="brand" href="/design-system" aria-label="Nimtech" onmouseenter={() => plays++}>
      {#key plays}
        <AnimatedMark once class="brand-mark" />
      {/key}
      <span>nimtech</span>
    </a>

    <div class="links">
      <a href="/design-system" class={['link', { 'active': overviewActive }]}>{$_('nav.overview')}</a>
      {#each navGroups as group}
        <Menu label={$_(`nav.${group.key}`)} active={groupActive(group.links.map((l) => l.path))}>
          {#snippet children(close)}
            {#each group.links as link}
              <a href={link.path} class={{ 'selected': isActive(link.path) }} onclick={close}>{$_(`nav.${link.key}`)}</a>
            {/each}
          {/snippet}
        </Menu>
      {/each}
      <a href="/for-ai" class={['link', { 'active': isActive('/for-ai') }]}>{$_('nav.forAi')}</a>
    </div>

    <div class="tools">
      <LanguageSelect />
      <ThemeToggle />
      <button class="burger" onclick={() => (mobileOpen = !mobileOpen)} aria-label={$_('nav.menu')} aria-expanded={mobileOpen}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          {#if mobileOpen}
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          {:else}
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          {/if}
        </svg>
      </button>
    </div>
  </div>

  {#if mobileOpen}
    <div class="sheet">
      <a href="/design-system" class={{ 'selected': overviewActive }} onclick={() => (mobileOpen = false)}>{$_('nav.overview')}</a>
      {#each navGroups as group}
        <p class="group">{$_(`nav.${group.key}`)}</p>
        {#each group.links as link}
          <a href={link.path} class={{ 'selected': isActive(link.path) }} onclick={() => (mobileOpen = false)}>{$_(`nav.${link.key}`)}</a>
        {/each}
      {/each}
      <a href="/for-ai" class={['for-ai', { 'selected': isActive('/for-ai') }]} onclick={() => (mobileOpen = false)}>{$_('nav.forAi')}</a>
    </div>
  {/if}
</nav>

<style>
  .nav {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
    z-index: 50;
    background: var(--nim-navy);
  }

  .bar {
    max-width: var(--page-max);
    margin-inline: auto;
    padding-inline: var(--page-gutter);
    block-size: var(--nav-size);
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 2rem;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: #ffffff;
    text-decoration: none;
    font-family: 'Titillium Web', sans-serif;
    font-weight: 600;
    font-size: var(--nim-title-md);
    letter-spacing: 0.03em;
  }

  .brand {
    --mark-color: #ffffff;
  }

  .brand :global(.brand-mark) {
    block-size: 1.5rem;
  }

  .links {
    display: flex;
    align-items: center;
    justify-content: end;
    gap: 2rem;
  }

  .link {
    font-weight: 600;
    font-size: var(--nim-body-sm);
    letter-spacing: 0.02em;
    color: #ffffff;
    opacity: 0.7;
    text-decoration: none;
    transition: opacity 150ms ease;
  }

  .link:hover {
    opacity: 1;
  }

  .link.active {
    color: var(--nim-coral);
    opacity: 1;
  }

  .tools {
    display: flex;
    align-items: center;
    gap: 1.25rem;
  }

  .burger {
    display: none;
    color: #ffffff;
  }

  .burger svg {
    inline-size: 1.5rem;
    block-size: 1.5rem;
  }

  .sheet {
    display: grid;
    padding: 0.5rem var(--page-gutter) 1rem;
    border-block-start: 1px solid color-mix(in srgb, #ffffff 10%, transparent);
  }

  .sheet a {
    padding-block: 0.625rem;
    font-weight: 600;
    font-size: var(--nim-body-sm);
    color: #ffffff;
    opacity: 0.75;
    text-decoration: none;
  }

  .sheet a.selected {
    color: var(--nim-coral);
    opacity: 1;
  }

  .sheet .for-ai {
    margin-block-start: 0.75rem;
  }

  .group {
    margin-block-start: 0.75rem;
    font-size: var(--nim-body-xs);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: color-mix(in srgb, #ffffff 50%, transparent);
  }

  @media (max-width: 48rem) {
    .links {
      display: none;
    }

    .bar {
      grid-template-columns: auto 1fr;
    }

    .tools {
      justify-content: end;
    }

    .burger {
      display: block;
    }
  }
</style>
