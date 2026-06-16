'use client'
import { SwitchRoot, SwitchControl, SwitchThumb } from '@heroui/react'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'

const Header = () => {
  const { isDark, toggleTheme } = useTheme()
  const { lang, t, toggleLang } = useLang()

  return (
    <header className="header">
      <div>
        <p className="eyebrow">{t.header.eyebrow}</p>
        <h1>{t.header.title}</h1>
        <p className="subtitle">{t.header.subtitle}</p>
      </div>
      <div className="header__controls">
        <button className="lang-toggle" onClick={toggleLang} title="Change language">
          {lang === 'es' ? 'EN' : 'ES'}
        </button>
        <div className="theme-toggle-wrap">
          <span className="theme-icon">{isDark ? '🌙' : '☀️'}</span>
          <SwitchRoot isSelected={isDark} onChange={toggleTheme}>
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
