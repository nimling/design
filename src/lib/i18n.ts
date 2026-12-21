import { addMessages, getLocaleFromNavigator, init, locale, register } from 'svelte-i18n'
import en from '@assets/locale/en.json'

export interface Language {
  code: string
  label: string
  short: string
  html: string
}

export const languages: Language[] = [
  { code: 'nob', label: 'Norsk', short: 'NO', html: 'nb' },
  { code: 'en-US', label: 'English', short: 'ENG', html: 'en' },
]

const storageKey = 'locale'

const initialLocale = (): string => {
  const stored = localStorage.getItem(storageKey)
  if (stored && languages.some((l) => l.code === stored)) return stored
  const navigator = getLocaleFromNavigator() ?? ''
  return /^(nb|nn|no)\b/i.test(navigator) ? 'nob' : 'en-US'
}

export const setupI18n = () => {
  addMessages('en-US', en)
  register('nob', () => import('@assets/locale/nob.json'))
  init({ fallbackLocale: 'en-US', initialLocale: initialLocale() })

  locale.subscribe((code) => {
    if (!code) return
    localStorage.setItem(storageKey, code)
    document.documentElement.lang = languages.find((l) => l.code === code)?.html ?? 'en'
  })
}
