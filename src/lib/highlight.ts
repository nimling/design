import { createCssVariablesTheme, createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

export type CodeLang = 'css' | 'html' | 'json' | 'shellscript'

const theme = createCssVariablesTheme({ name: 'tokens', variablePrefix: '--shiki-' })

let highlighter: Promise<HighlighterCore> | undefined

const load = () =>
  (highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [
      import('shiki/langs/css.mjs'),
      import('shiki/langs/html.mjs'),
      import('shiki/langs/json.mjs'),
      import('shiki/langs/shellscript.mjs'),
    ],
    engine: createJavaScriptRegexEngine(),
  }))

export const highlight = async (code: string, lang: CodeLang) =>
  (await load()).codeToHtml(code, { lang, theme: 'tokens' })
