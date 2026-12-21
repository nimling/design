<script lang="ts">
  import rndClip from '@lib/directives/rnd-clip'

  interface Props {
    title: string
    quote: string
    value: string
    label: string
  }

  let { title, quote, value, label }: Props = $props()

  let section = $state<HTMLElement>()
  let visible = $state(false)

  $effect(() => {
    if (!section) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  })
</script>

<section bind:this={section} class={{ visible }}>
  <div class="inner">
    <div class="blob blob-1" {@attach rndClip({ wobble: 0.09, inset: 0.05, points: 12 })}></div>
    <div class="blob blob-2" {@attach rndClip({ wobble: 0.12, inset: 0.07, points: 9 })}></div>
    <div class="blob blob-3" {@attach rndClip({ wobble: 0.11, inset: 0.06, points: 11 })}></div>
    <h2 class="statement reveal" style="--delay: 0ms">{title}</h2>
    <blockquote class="quote reveal" style="--delay: 120ms">{quote}</blockquote>
    <div class="figure reveal" style="--delay: 240ms">
      <span class="value">{value}</span>
      <span class="label">{label}</span>
    </div>
  </div>
</section>

<style>
  section {
    padding-block: clamp(3rem, 8vw, 6rem);
  }

  .inner {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    grid-template-rows: auto auto;
    gap: clamp(0.5rem, 1.2vw, 1.25rem) clamp(0.5rem, 1.5vw, 1.5rem);
  }

  .blob {
    position: absolute;
    z-index: -1;
    border-radius: 50%;
    pointer-events: none;
  }

  .blob-1 {
    inset: -20% 0% -8% 4%;
    background: var(--mar-wire-fill);
    opacity: 0.5;
  }

  .blob-2 {
    inset: -30% 1% -2% 52%;
    background: var(--mar-wire-fill);
    opacity: 0.4;
  }

  .blob-3 {
    inset: -12% 46% -28% 0%;
    background: var(--nim-peach);
    opacity: 0.3;
  }

  .statement {
    grid-column: 4 / -1;
    grid-row: 1;
    font-family: var(--nim-font-title);
    font-weight: 600;
    font-size: clamp(1.25rem, 0.75rem + 1.6vw, 2.25rem);
    line-height: 1.1;
  }

  .quote {
    grid-column: 2 / 7;
    grid-row: 2;
    align-self: center;
    font-size: clamp(1rem, 0.85rem + 0.5vw, 1.3rem);
    line-height: 1.5;
    color: var(--mar-text-muted-color);
  }

  .quote::before {
    content: '\201C';
    display: block;
    font-family: var(--nim-font-title);
    font-size: clamp(2.2em, 1.2em + 2.4vw, 4em);
    line-height: 0.6;
    block-size: 0.5em;
    color: var(--mar-text-color);
  }

  .figure {
    grid-column: 7 / 12;
    grid-row: 2;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
  }

  .value {
    font-family: var(--nim-font-title);
    font-weight: 600;
    font-size: clamp(4rem, 1.5rem + 9vw, 11rem);
    line-height: 0.85;
    letter-spacing: -0.04em;
    color: var(--nim-coral);
  }

  .label {
    margin-block-start: 0.5rem;
    font-size: var(--nim-body-xs);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--mar-text-faint-color);
  }

  @media (max-width: 56rem) {
    .inner {
      grid-template-columns: 1fr;
      grid-template-rows: none;
      gap: clamp(1.25rem, 7vw, 2.75rem);
    }

    .statement,
    .quote,
    .figure {
      grid-column: 1;
      grid-row: auto;
    }

    .blob-1 {
      inset: -4% 0% -4% 0%;
    }

    .blob-2 {
      inset: 24% 0% -10% 20%;
    }

    .blob-3 {
      inset: -10% 30% 26% 0%;
    }
  }
</style>
