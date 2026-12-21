<script lang="ts">
  import { Router, currentRoute, type Routes } from 'sly-svelte-location-router'
  import { _, isLoading, locale } from 'svelte-i18n'
  import Navigation from '@components/Navigation.svelte'
  import AnimatedMark from '@components/AnimatedMark.svelte'

  const routes: Routes = {
    '/': '/design-system',
    '/design-system': {
      name: 'design-system',
      component: () => import('@pages/DesignSystemPage.svelte'),
      translations: { nob: '/designsystem' },
    },
    '/logo': {
      name: 'logo',
      component: () => import('@pages/LogoPage.svelte'),
    },
    '/colors': {
      name: 'colors',
      component: () => import('@pages/ColorsPage.svelte'),
      translations: { nob: '/farger' },
    },
    '/typography': {
      name: 'typography',
      component: () => import('@pages/TypographyPage.svelte'),
      translations: { nob: '/typografi' },
    },
    '/graphics': {
      name: 'graphics',
      component: () => import('@pages/GraphicsPage.svelte'),
      translations: { nob: '/grafikk' },
    },
    '/motion': {
      name: 'motion',
      component: () => import('@pages/MotionPage.svelte'),
      translations: { nob: '/bevegelse' },
    },
    '/stack': {
      name: 'stack',
      component: () => import('@pages/StackPage.svelte'),
      translations: { nob: '/teknologi' },
    },
    '/theme': {
      name: 'theme',
      component: () => import('@pages/ThemePage.svelte'),
      translations: { nob: '/tema' },
    },
    '/components': {
      name: 'components',
      component: () => import('@pages/ComponentsPage.svelte'),
      translations: { nob: '/komponenter' },
    },
    '/layout': {
      name: 'layout',
      component: () => import('@pages/LayoutPage.svelte'),
      translations: { nob: '/oppsett' },
    },
    '/pages': {
      name: 'pages',
      component: () => import('@pages/PagesPage.svelte'),
      translations: { nob: '/sider' },
    },
    '/apps': {
      name: 'apps',
      component: () => import('@pages/AppsPage.svelte'),
      translations: { nob: '/apper' },
    },
    '/language': {
      name: 'language',
      component: () => import('@pages/LanguagePage.svelte'),
      translations: { nob: '/sprak' },
    },
    '/for-ai': {
      name: 'for-ai',
      component: () => import('@pages/ForAiPage.svelte'),
      translations: { nob: '/for-ki' },
    },
  }

  $effect(() => {
    void $currentRoute.path
    window.scrollTo({ top: 0 })
  })
</script>

{#if $isLoading}
  <AnimatedMark overlay />
{:else}
  <Navigation />
  <main>
    <Router {routes} fallback={() => import('@pages/DesignSystemPage.svelte')} defaultLocale="en-US" bind:locale={$locale}>
      <div class="loading">
        <AnimatedMark label={$_('common.loading')} />
      </div>
    </Router>
  </main>
{/if}

<style>
  main {
    min-block-size: 100vh;
  }

  .loading {
    display: grid;
    place-items: center;
    min-block-size: 100vh;
  }
</style>
