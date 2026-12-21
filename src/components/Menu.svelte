<script lang="ts">
  import type { Snippet } from 'svelte'

  interface Props {
    label: string
    active?: boolean
    align?: 'start' | 'end'
    trigger?: Snippet
    children: Snippet<[() => void]>
  }

  let { label, active = false, align = 'start', trigger, children }: Props = $props()

  let open = $state(false)
  let root = $state<HTMLElement>()

  const close = () => (open = false)

  $effect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (!root?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('click', onClick)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('click', onClick)
      window.removeEventListener('keydown', onKey)
    }
  })
</script>

<div class="menu" bind:this={root}>
  <button
    class={["trigger", { active }]}
    aria-haspopup="true"
    aria-expanded={open}
    aria-label={label}
    onclick={() => (open = !open)}
  >
    {#if trigger}{@render trigger()}{:else}{label}{/if}
    <svg class={['chevron', { 'flipped': open }]} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6" />
    </svg>
  </button>
  {#if open}
    <div class={['panel', { 'end': align === 'end' }]} role="menu">
      {@render children(close)}
    </div>
  {/if}
</div>

<style>
  .menu {
    position: relative;
  }

  .trigger {
    display: inline-flex;
    align-items: center;
    gap: 0.25em;
    font-weight: 600;
    font-size: var(--nim-body-sm);
    letter-spacing: 0.02em;
    color: #ffffff;
    opacity: 0.7;
    transition: opacity 150ms ease, color 150ms ease;
  }

  .trigger:hover,
  .trigger[aria-expanded='true'] {
    opacity: 1;
  }

  .trigger.active {
    color: var(--nim-coral);
    opacity: 1;
  }

  .chevron {
    inline-size: 1em;
    block-size: 1em;
    transition: transform 200ms ease;
  }

  .chevron.flipped {
    transform: rotate(180deg);
  }

  .panel {
    position: absolute;
    inset-block-start: calc(100% + 0.75rem);
    inset-inline-start: -0.875rem;
    z-index: 60;
    min-inline-size: max-content;
    display: grid;
    padding: 0.25rem;
    border-radius: var(--mar-radius-content);
    border: 1px solid var(--nim-dark-border);
    background: var(--nim-navy);
    box-shadow: 0 0.75em 2em -0.5em color-mix(in oklab, #000000, transparent 50%);
    animation: drop 200ms ease-out;
  }

  .panel.end {
    inset-inline-start: auto;
    inset-inline-end: -0.875rem;
  }

  .panel :global(a),
  .panel :global(button) {
    display: block;
    padding: 0.5rem 0.875rem;
    border-radius: var(--mar-radius-block);
    font-size: var(--nim-body-sm);
    font-weight: 500;
    color: color-mix(in srgb, #ffffff 80%, transparent);
    text-decoration: none;
    text-align: start;
    white-space: nowrap;
    transition: background-color 150ms ease, color 150ms ease;
  }

  .panel :global(a:hover),
  .panel :global(button:hover) {
    background: var(--nim-dark-navy);
    color: #ffffff;
  }

  .panel :global(.selected) {
    color: var(--nim-coral);
  }

  @keyframes drop {
    from {
      opacity: 0;
      transform: translateY(-0.25rem);
    }
  }
</style>
