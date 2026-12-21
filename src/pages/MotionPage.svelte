<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import AnimatedMark from '@components/AnimatedMark.svelte'
  import WaveDivider from '@components/WaveDivider.svelte'
  import OrganicStatement from '@components/OrganicStatement.svelte'
  import Rules from '@components/Rules.svelte'
</script>

<div class="page">
  <PageHero title={$_('motion.title')} subtitle={$_('motion.subtitle')} accent="var(--nim-coral)" />

  <section class="block">
    <h2 class="title-lg">{$_('motion.spinner.title')}</h2>
    <p class="text">{$_('motion.spinner.text')}</p>
    <div class="grid wide">
      <div class="card">
        <div class="card-stage light"><AnimatedMark /></div>
        <div class="card-foot">
          <div>
            <p class="card-label">{$_('motion.spinner.svelte')}</p>
            <p class="card-desc mono">src/components/AnimatedMark.svelte</p>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-stage plain"><img class="smil" src="/graphics/loading-spinner.svg" alt="" /></div>
        <div class="card-foot">
          <div>
            <p class="card-label">{$_('motion.spinner.smil')}</p>
            <p class="card-desc mono">/graphics/loading-spinner.svg</p>
          </div>
          <div class="chips"><a class="chip" href="/graphics/loading-spinner.svg" download>SVG</a></div>
        </div>
      </div>
    </div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('motion.wave.title')}</h2>
    <p class="text">{$_('motion.wave.text')}</p>
    <div class="panel"><WaveDivider /></div>
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('motion.organic.title')}</h2>
    <p class="text">{$_('motion.organic.text')}</p>
    <OrganicStatement
      title={$_('motion.organic.sampleTitle')}
      quote={$_('motion.organic.sampleQuote')}
      value="48"
      label={$_('motion.organic.sampleLabel')}
    />
  </section>

  <section class="block">
    <h2 class="title-lg">{$_('motion.timing.title')}</h2>
    <div class="table-wrap">
      <table class="spec">
        <thead>
          <tr>
            <th>{$_('motion.timing.what')}</th>
            <th>{$_('motion.timing.duration')}</th>
            <th>{$_('motion.timing.easing')}</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>{$_('motion.timing.hover')}</td><td class="mono">150ms</td><td class="mono">ease</td></tr>
          <tr><td>{$_('motion.timing.menu')}</td><td class="mono">200ms</td><td class="mono">ease-out</td></tr>
          <tr><td>{$_('motion.timing.collapse')}</td><td class="mono">--mar-collapse-duration 0.25s</td><td class="mono">--mar-collapse-ease</td></tr>
          <tr><td>{$_('motion.timing.reveal')}</td><td class="mono">600ms</td><td class="mono">ease</td></tr>
          <tr><td>{$_('motion.timing.loader')}</td><td class="mono">3s</td><td class="mono">ease-in-out</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <section>
    <h2 class="title-lg">{$_('motion.rulesTitle')}</h2>
    <div class="panel"><Rules key="motion.rules" /></div>
  </section>
</div>

<style>
  .smil {
    inline-size: 5rem;
  }
</style>
