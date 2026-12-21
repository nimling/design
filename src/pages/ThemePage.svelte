<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import CodeBlock from '@components/CodeBlock.svelte'
  import Rules from '@components/Rules.svelte'
  import themeCss from '@/styles/theme.css?raw'

  const semantic = [
    { token: '--page-background', light: '#ffffff', dark: 'bluegray-950' },
    { token: '--text-color', light: 'navy', dark: '#ffffff' },
    { token: '--text-muted-color', light: 'navy 62%', dark: 'white 75%' },
    { token: '--content-background', light: '#ffffff', dark: 'bluegray-800' },
    { token: '--content-border-color', light: 'soft-purple', dark: 'bluegray-700' },
    { token: '--highlight-background', light: 'light-bg', dark: 'bluegray-800' },
    { token: '--accent-color', light: 'coral', dark: 'coral' },
    { token: '--info-color', light: 'indigo', dark: 'indigo 70% white' },
    { token: '--glass-surface', light: 'white 70%', dark: 'bluegray-900 70%' },
  ]

  const prePaint = `<script>
  (() => {
    const stored = localStorage.getItem('theme')
    const theme = stored === 'dark' || stored === 'light'
      ? stored
      : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle('dark', theme === 'dark')
  })()
<\/script>`

  const layers = `:root {
  --nim-coral: #fe947c;
  --nim-indigo: #6966da;
  --nim-navy: #131322;
}

:root[data-theme="light"] {
  --text-color: var(--nim-navy);
  --content-background: #ffffff;
}

:root[data-theme="dark"] {
  --text-color: #ffffff;
  --content-background: var(--nim-bluegray-800);
}

.card {
  color: var(--text-color);
  background: var(--content-background);
}`

  const download = () => {
    const url = URL.createObjectURL(new Blob([themeCss], { type: 'text/css' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'nimtech-theme.css'
    a.click()
    URL.revokeObjectURL(url)
  }
</script>

<div class="page">
  <PageHero title={$_('theme.title')} subtitle={$_('theme.subtitle')} accent="var(--nim-indigo)" />

  <section class="block">
    <h2 class="title-lg">{$_('theme.layers.title')}</h2>
    <p class="text">{$_('theme.layers.text')}</p>
    <div class="code-split">
      <div class="panel"><Rules key="theme.layers.rules" dot="var(--nim-indigo)" /></div>
      <CodeBlock code={layers} lang="css" />
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('theme.semantic.title')}</h2>
    <p class="text">{$_('theme.semantic.text')}</p>
    <div class="table-wrap">
      <table class="spec">
        <thead>
          <tr>
            <th>{$_('theme.semantic.token')}</th>
            <th>{$_('theme.semantic.light')}</th>
            <th>{$_('theme.semantic.dark')}</th>
          </tr>
        </thead>
        <tbody>
          {#each semantic as row}
            <tr>
              <td class="mono">{row.token}</td>
              <td class="mono">{row.light}</td>
              <td class="mono">{row.dark}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('theme.dark.title')}</h2>
    <p class="text">{$_('theme.dark.text')}</p>
    <CodeBlock code={prePaint} lang="html" />
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('theme.palette.title')}</h2>
    <p class="text">{$_('theme.palette.text')}</p>
    <div class="palette-head">
      <span class="mono small muted">theme.css</span>
      <button class="chip" onclick={download}>{$_('theme.palette.download')}</button>
    </div>
    <CodeBlock code={themeCss} lang="css" tall />
  </section>

  <section>
    <h2 class="title-lg">{$_('theme.rulesTitle')}</h2>
    <div class="panel"><Rules key="theme.rules" /></div>
  </section>
</div>

<style>
  .code-split {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 24rem), 1fr));
    align-items: start;
  }

  .palette-head {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    margin-block-end: 1rem;
  }
</style>
