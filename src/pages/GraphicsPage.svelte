<script lang="ts">
  import { _ } from 'svelte-i18n'
  import PageHero from '@components/PageHero.svelte'
  import { graphics } from '@lib/brandData'
</script>

<div class="page">
  <PageHero title={$_('graphics.title')} subtitle={$_('graphics.subtitle')} accent="var(--nim-coral)" />

  <div class="grid">
    {#each graphics as graphic}
      <div class="card">
        <div class="card-stage light">
          {#if graphic.preview.endsWith('.mp4')}
            <video src={graphic.preview} autoplay loop muted playsinline></video>
          {:else}
            <img src={graphic.preview} alt={$_(`graphics.items.${graphic.id}.label`)} />
          {/if}
        </div>
        <div class="card-foot">
          <div>
            <p class="card-label">{$_(`graphics.items.${graphic.id}.label`)}</p>
            <p class="card-desc">{$_(`graphics.items.${graphic.id}.description`)}</p>
          </div>
          <div class="chips">
            {#each graphic.formats as format}
              <a class="chip" href={format.href} download>{format.label}</a>
            {/each}
          </div>
        </div>
      </div>
    {/each}
  </div>
</div>

<style>
  img,
  video {
    max-block-size: 10rem;
    inline-size: auto;
  }
</style>
