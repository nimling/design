<script lang="ts">
  import type { TypeSpec } from '@lib/brandData'

  interface Props {
    specs: TypeSpec[]
    title: string
  }

  let { specs, title }: Props = $props()
</script>

<div class="mb-12">
  <h3 class="font-title font-semibold text-title-md text-navy dark:text-white mb-6">{title}</h3>
  <div class="overflow-x-auto">
    <table class="w-full">
      <thead>
        <tr class="border-b border-soft-purple dark:border-bluegray-700">
          <th class="text-left font-body font-medium text-xs text-navy/40 dark:text-white/50 uppercase tracking-wider pb-3 pr-6">Name</th>
          <th class="text-left font-body font-medium text-xs text-navy/40 dark:text-white/50 uppercase tracking-wider pb-3 pr-6">Weight</th>
          <th class="text-left font-body font-medium text-xs text-navy/40 dark:text-white/50 uppercase tracking-wider pb-3 pr-6">Size / Line</th>
          <th class="text-left font-body font-medium text-xs text-navy/40 dark:text-white/50 uppercase tracking-wider pb-3 pr-6">Preview</th>
          <th class="text-left font-body font-medium text-xs text-navy/40 dark:text-white/50 uppercase tracking-wider pb-3">Usage</th>
        </tr>
      </thead>
      <tbody>
        {#each specs as spec}
          <tr class="border-b border-soft-purple/50 dark:border-bluegray-700/50">
            <td class="py-4 pr-6">
              <span class="font-body font-medium text-sm text-navy dark:text-white">{spec.name}</span>
            </td>
            <td class="py-4 pr-6">
              <span class="font-body text-sm text-navy/60 dark:text-white/75">{spec.weight} ({spec.weightValue})</span>
            </td>
            <td class="py-4 pr-6">
              <span class="font-mono text-sm text-navy/60 dark:text-white/75">{spec.size} / {spec.lineHeight}</span>
            </td>
            <td class="py-4 pr-6">
              <span
                style:font-family={spec.family}
                style:font-weight={spec.weightValue}
                style:font-size={spec.size}
                style:line-height={spec.lineHeight}
                class="text-navy dark:text-white"
              >
                Aa Bb Cc
              </span>
            </td>
            <td class="py-4">
              <span class="font-body text-sm text-navy/50 dark:text-white/60">{spec.usage}</span>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
