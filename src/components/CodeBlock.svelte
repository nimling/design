<script lang="ts">
  import { highlight, type CodeLang } from '@lib/highlight'

  interface Props {
    code: string
    lang: CodeLang
    tall?: boolean
  }

  let { code, lang, tall = false }: Props = $props()

  const html = $derived(highlight(code, lang))
</script>

<div class={['code-block', { tall }]}>
  {#await html}
    <pre class="code">{code}</pre>
  {:then markup}
    {@html markup}
  {:catch}
    <pre class="code">{code}</pre>
  {/await}
</div>

<style>
  .code-block {
    --shiki-foreground: var(--mar-code-fg);
    --shiki-background: var(--mar-code-bg);
    --shiki-token-keyword: var(--mar-code-keyword);
    --shiki-token-constant: var(--mar-code-literal);
    --shiki-token-string: var(--mar-code-string);
    --shiki-token-string-expression: var(--mar-code-string);
    --shiki-token-comment: var(--mar-code-comment);
    --shiki-token-function: var(--mar-code-function);
    --shiki-token-parameter: var(--mar-code-name);
    --shiki-token-punctuation: var(--mar-code-default);
    --shiki-token-link: var(--mar-code-tag);
    min-inline-size: 0;
  }

  .code-block :global(pre) {
    margin: 0;
    border: 1px solid var(--mar-content-border-color);
    padding: 1.25rem 1.5rem;
    border-radius: var(--mar-radius-content);
    background: var(--mar-code-bg);
    color: var(--mar-code-fg);
    font-family: var(--nim-font-mono);
    font-size: var(--nim-body-sm);
    line-height: 1.6;
    overflow: auto;
    tab-size: 2;
  }

  .code-block :global(code) {
    font-size: inherit;
  }

  .tall :global(pre) {
    max-block-size: 36rem;
  }
</style>
