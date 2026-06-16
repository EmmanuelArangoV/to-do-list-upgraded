'use client'
import { SwitchRoot, SwitchControl, SwitchThumb } from '@heroui/react'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'
import { SunIcon, MoonIcon } from './icons'

const Header = () => {
  const { isDark, toggleTheme } = useTheme()
  const { lang, t, toggleLang } = useLang()

  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo">
          <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="10" fill="url(#logo-grad)" />
            <path d="M9 16l5 5 9-9" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <defs>
              <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#7c6bff" />
                <stop offset="1" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div>
          <h1 className="header__title">{t.header.eyebrow}</h1>
          <p className="header__subtitle">{t.header.subtitle}</p>
        </div>
      </div>

      <div className="header__controls">
        <button className="lang-toggle" onClick={toggleLang} aria-label="Change language">
          {lang === 'es' ? 'EN' : 'ES'}
        </button>

        <div className="theme-toggle-wrap">
          {isDark ? <MoonIcon className="theme-icon" /> : <SunIcon className="theme-icon" />}
          <SwitchRoot isSelected={isDark} onChange={toggleTheme} aria-label="Toggle dark mode">
            <SwitchControl>
              <SwitchThumb />
            </SwitchControl>
          </SwitchRoot>
        </div>
      </div>
    </header>
  )
}

export default Header
