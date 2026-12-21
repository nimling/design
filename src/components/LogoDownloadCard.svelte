<script lang="ts">
  import { _ } from 'svelte-i18n'
  import type { LogoDownload } from '@lib/brandData'

  interface Props {
    logo: LogoDownload
  }

  let { logo }: Props = $props()
</script>

<div class="card">
  <div class="card-stage {logo.variant}">
    <img src={logo.preview} alt={$_(`logo.files.${logo.id}.label`)} />
  </div>
  <div class="card-foot">
    <div>
      <p class="card-label">{$_(`logo.files.${logo.id}.label`)}</p>
      <p class="card-desc">{$_(`logo.files.${logo.id}.description`)}</p>
    </div>
    <div class="chips">
      {#each logo.formats as format}
        <a class="chip" href={format.href} download>{format.label}</a>
      {/each}
    </div>
  </div>
</div>

<style>
  img {
    block-size: 4rem;
    inline-size: auto;
  }

  .chips {
    justify-content: end;
  }
</style>
