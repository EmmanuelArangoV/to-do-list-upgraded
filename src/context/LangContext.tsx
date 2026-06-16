'use client'
import { createContext, useContext, useState } from 'react'
import { es } from '../i18n/es'
import { en } from '../i18n/en'

type Lang = 'es' | 'en'
type Translations = typeof es

const translations: Record<Lang, Translations> = { es, en }

interface LangContextType {
  lang: Lang
  t: Translations
  toggleLang: () => void
}

const LangContext = createContext<LangContextType>({
  lang: 'es',
  t: es,
  toggleLang: () => {},
})

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('es')

  const toggleLang = () => setLang((l) => (l === 'es' ? 'en' : 'es'))

  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggleLang }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
