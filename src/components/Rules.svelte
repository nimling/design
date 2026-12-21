<script lang="ts">
  import { json } from 'svelte-i18n'

  interface Props {
    key: string
    dot?: string
  }

  let { key, dot = '' }: Props = $props()

  const lines = $derived(($json(key) as string[] | undefined) ?? [])
</script>

<ul class="dots" style:--dot={dot || null}>
  {#each lines as line}
    <li>{line}</li>
  {/each}
</ul>
