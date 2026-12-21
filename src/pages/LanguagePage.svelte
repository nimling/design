<script lang="ts">
  import { _, locale } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import Rules from '@components/Rules.svelte'
  import { languages } from '@lib/i18n'

  const setup = `import { addMessages, getLocaleFromNavigator, init, register } from 'svelte-i18n'
import en from '@assets/locale/en.json'

addMessages('en-US', en)
register('nob', () => import('@assets/locale/nob.json'))

init({
  fallbackLocale: 'en-US',
  initialLocale: getLocaleFromNavigator(),
})`

  const usage = `<script lang="ts">
  import { _, locale } from 'svelte-i18n'
<\/script>

<h1>{$_('colors.title')}</h1>
<button onclick={() => locale.set('nob')}>Norsk</button>`

  const routes = `const routes: Routes = {
  '/colors': {
    name: 'colors',
    component: () => import('@pages/ColorsPage.svelte'),
    translations: { nob: '/farger' },
  },
}

<Router {routes} defaultLocale="en-US" bind:locale={$locale} />`

  const files = `src/assets/locale/
  en.json      bundled, the fallback
  nob.json     loaded on demand

{
  "nav": { "colors": "Farger" },
  "colors": { "title": "Farger" }
}`
</script>

<div class="page">
  <PageHero title={$_('language.title')} subtitle={$_('language.subtitle')} accent="var(--nim-indigo)" />

  <section class="block">
    <h2 class="title-lg">{$_('language.selector.title')}</h2>
    <p class="text">{$_('language.selector.text')}</p>
    <div class="panel live">
      <div class="track">
        {#each languages as lang (lang.code)}
          <button class={['seg', { 'on': $locale === lang.code }]} aria-pressed={$locale === lang.code} onclick={() => locale.set(lang.code)}>
            {lang.label}
          </button>
        {/each}
      </div>
      <p class="small muted">{$_('language.selector.current')}: <span class="mono">{$locale}</span></p>
    </div>
    <div class="panel after"><Rules key="language.selector.rules" dot="var(--nim-indigo)" /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('language.setup.title')}</h2>
    <p class="text">{$_('language.setup.text')}</p>
    <div class="split">
      <pre class="code">{setup}</pre>
      <pre class="code">{files}</pre>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('language.usage.title')}</h2>
    <p class="text">{$_('language.usage.text')}</p>
    <div class="split">
      <pre class="code">{usage}</pre>
      <pre class="code">{routes}</pre>
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('language.rulesTitle')}</h2>
    <div class="panel"><Rules key="language.rules" /></div>
  </section>
</div>

<style>
  .after {
    margin-block-start: 1.5rem;
  }

  .split {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
    align-items: start;
  }

  .live {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }

  .track {
    display: inline-flex;
    gap: 0.125rem;
    padding: var(--mar-track-inset);
    border-radius: var(--mar-radius-field);
    background: var(--mar-wire-fill);
  }

  .seg {
    min-block-size: var(--mar-control-sm);
    padding: var(--mar-control-pad-y) var(--mar-control-pad-x);
    border-radius: calc(var(--mar-radius-field) - var(--mar-track-inset));
    font-size: var(--nim-body-sm);
    font-weight: 500;
    color: var(--mar-text-muted-color);
  }

  .seg.on {
    background: var(--mar-content-background);
    color: var(--mar-text-color);
  }
</style>
