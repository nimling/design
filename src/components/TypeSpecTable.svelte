<script lang="ts">
  import { _ } from 'svelte-i18n'
  import type { TypeSpec } from '@lib/brandData'

  interface Props {
    specs: TypeSpec[]
    title: string
  }

  let { specs, title }: Props = $props()
</script>

<h3 class="title-md">{title}</h3>
<div class="table-wrap">
  <table class="spec">
    <thead>
      <tr>
        <th>{$_('typography.table.name')}</th>
        <th>{$_('typography.table.weight')}</th>
        <th>{$_('typography.table.size')}</th>
        <th>{$_('typography.table.preview')}</th>
        <th>{$_('typography.table.usage')}</th>
      </tr>
    </thead>
    <tbody>
      {#each specs as spec}
        <tr>
          <td>{spec.name}</td>
          <td>{spec.weight} ({spec.weightValue})</td>
          <td class="mono">{spec.size} / {spec.lineHeight}</td>
          <td>
            <span
              class="preview"
              style:font-family={`'${spec.family}', sans-serif`}
              style:font-weight={spec.weightValue}
              style:font-size={spec.size}
              style:line-height={spec.lineHeight}
            >
              Aa Bb Cc
            </span>
          </td>
          <td>{$_(`typography.usage.${spec.id}`)}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .preview {
    color: var(--mar-text-color);
    white-space: nowrap;
  }
</style>
