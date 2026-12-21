<script lang="ts">
  import type { Snippet } from 'svelte'
  import { _ } from 'svelte-i18n'

  interface Props {
    title: string
    caption?: string
    verdict?: 'do' | 'dont'
    children: Snippet
  }

  let { title, caption = '', verdict, children }: Props = $props()
</script>

<figure class="example {verdict ?? ''}">
  <div class="example-frame">
    {@render children()}
  </div>
  <figcaption class="example-caption">
    {#if verdict}
      <span class="verdict-title {verdict}">{$_(`common.${verdict}`)}</span>
    {/if}
    <span><strong>{title}</strong>{#if caption}. {caption}{/if}</span>
  </figcaption>
</figure>
