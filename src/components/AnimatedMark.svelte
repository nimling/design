<script lang="ts">
  interface Props {
    once?: boolean
    overlay?: boolean
    label?: string
    class?: string
  }

  let { once = false, overlay = false, label = 'Loading', class: className = '' }: Props = $props()

  const maskId = `nr${Math.random().toString(36).slice(2, 8)}`
</script>

<div class={['mark', className, { once, loop: !once, overlay }]} role={once ? undefined : 'status'} aria-label={once ? undefined : label}>
  <svg class="n-logo" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 4226 3336" aria-hidden="true">
    <defs>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="4226" height="3336">
        <rect x="0" y="0" width="4226" height="3336" fill="black" />
        <path
          class="mask-trail"
          d="M 4226 451 L 2840 451 L 2844 2868 L 466 455"
          pathLength="100"
          stroke="white"
          stroke-width="1200"
          stroke-linecap="round"
          stroke-linejoin="round"
          fill="none"
        />
        <circle class="mask-dot" cx="0" cy="0" r="479.5" fill="white" />
      </mask>
    </defs>

    <g>
      <path stroke="var(--mark-base)" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91" />
      <path fill="var(--mark-base)" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z" />
      <path stroke="var(--mark-base)" stroke-linecap="square" stroke-width="901" d="M3775 451h-935" />
    </g>

    <g class="accent-overlay" mask="url(#{maskId})">
      <path stroke="var(--mark-accent)" stroke-linecap="round" stroke-width="901" d="M466.086 455.621 2844.62 2868.91" />
      <path fill="var(--mark-accent)" d="M2390.94 2845.69c.15 248.8 201.96 450.38 450.77 450.23 248.8-.14 450.38-201.96 450.23-450.76l-901 .53Zm899.59-2394.956L3290.26.233943l-901 .531368.27 450.499689 901-.531Zm1.41 2394.426-1.41-2394.426-901 .531 1.41 2394.425 901-.53Z" />
      <path stroke="var(--mark-accent)" stroke-linecap="square" stroke-width="901" d="M3775 451h-935" />
    </g>

    <circle class="base-dot" cx="479.5" cy="2856.5" r="479.5" fill="var(--mark-base)" />
    <circle class="bottom-left-dot" cx="479.5" cy="2856.5" r="479.5" fill="var(--mark-accent)" />
    <circle class="dot" cx="0" cy="0" r="479.5" fill="var(--mark-accent)" />
  </svg>
</div>

<style>
  .mark {
    --mark-base: var(--mark-color, var(--mar-text-color));
    --mark-accent: var(--nim-coral);
    display: grid;
    place-items: center;
  }

  .mark.loop {
    padding: 2rem;
  }

  .mark.overlay {
    position: absolute;
    inset: 0;
    z-index: 10;
    background: color-mix(in srgb, var(--mar-page-background), transparent 30%);
    backdrop-filter: blur(0.5rem);
  }

  .n-logo {
    block-size: auto;
    aspect-ratio: 4226 / 3336;
  }

  .loop .n-logo {
    inline-size: 5rem;
  }

  .once .n-logo {
    block-size: 100%;
    inline-size: auto;
  }

  .base-dot {
    opacity: 0;
  }

  .once .base-dot {
    animation: base-dot-in 3s linear 1 forwards;
  }

  .once .accent-overlay,
  .once .bottom-left-dot,
  .once .mask-trail,
  .once .mask-dot,
  .once .dot {
    animation-iteration-count: 1;
    animation-fill-mode: forwards;
  }

  @keyframes base-dot-in {
    0%,
    81% {
      opacity: 0;
    }
    82%,
    100% {
      opacity: 1;
    }
  }

  .accent-overlay {
    animation: accent-fade 3s linear infinite;
  }

  .bottom-left-dot {
    opacity: 0;
    animation: bottom-dot-fade 3s linear infinite;
  }

  .mask-trail {
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
    animation: reveal-trail 3s ease-in-out infinite;
  }

  .mask-dot,
  .dot {
    offset-path: path('M 4226 451 L 2840 451 L 2844 2868 L 466 455 L 479.5 3100 L 479.5 2650 L 479.5 2856.5');
    offset-rotate: 0deg;
    offset-distance: 0%;
    animation: dot-move 3s linear infinite;
  }

  @keyframes dot-move {
    0% {
      offset-distance: 0%;
      opacity: 1;
      animation-timing-function: ease-in-out;
    }
    50% {
      offset-distance: 68.5%;
      opacity: 1;
      animation-timing-function: linear;
    }
    55% {
      offset-distance: 68.5%;
      opacity: 1;
      animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45);
    }
    72% {
      offset-distance: 93.7%;
      opacity: 1;
      animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1);
    }
    78% {
      offset-distance: 98%;
      opacity: 1;
      animation-timing-function: ease-in-out;
    }
    82%,
    90% {
      offset-distance: 100%;
      opacity: 1;
    }
    96%,
    100% {
      offset-distance: 100%;
      opacity: 0;
    }
  }

  @keyframes reveal-trail {
    0% {
      stroke-dashoffset: 100;
    }
    50%,
    100% {
      stroke-dashoffset: 0;
    }
  }

  @keyframes accent-fade {
    0%,
    90% {
      opacity: 1;
    }
    96%,
    100% {
      opacity: 0;
    }
  }

  @keyframes bottom-dot-fade {
    0%,
    81% {
      opacity: 0;
    }
    82%,
    90% {
      opacity: 1;
    }
    96%,
    100% {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .accent-overlay,
    .bottom-left-dot,
    .mask-trail,
    .mask-dot,
    .dot {
      animation: none;
    }

    .accent-overlay {
      mask: none;
    }

    .bottom-left-dot {
      opacity: 1;
    }

    .dot {
      display: none;
    }

    .once .accent-overlay,
    .once .bottom-left-dot {
      display: none;
    }

    .once .base-dot {
      opacity: 1;
    }
  }
</style>
