import { memo } from 'react'
import { Link, NavLink } from 'react-router-dom'
import clsx from 'clsx'
import { useTranslation } from 'react-i18next'
import { GitHubLogoIcon } from '@radix-ui/react-icons'
import { LanguageSelect } from '@/components/language-select'
import { ModeToggle } from '@/components/mode-toggle'
import { Logo } from '@/components/logo'

function navLinkClassName({ isActive }: { isActive: boolean }) {
  return clsx('transition-colors hover:text-foreground/80 text-sm', isActive ? 'text-foreground' : 'text-foreground/60')
}

const Header = memo(() => {
  const { t } = useTranslation()
  return (
    <header className="grid min-h-[64px] grid-cols-[minmax(0,1fr)_auto] grid-rows-[40px_auto] items-center gap-x-2 border-b px-2 py-2 sm:flex sm:h-[64px] sm:shrink-0 sm:justify-between sm:gap-2 sm:px-0 sm:py-0">
      <div className="flex min-w-0 items-center space-x-3 sm:space-x-6">
        <Link to="/" className="pr-0 sm:ml-9 sm:pr-2">
          <div className="flex items-center">
            <Logo width={32} height={32} className="mr-2 sm:mr-4" />
            <span className="font-bold">Regex Vis</span>
          </div>
        </Link>
      </div>
      <nav className="col-span-2 row-start-2 flex items-center gap-4 px-1 pb-1 sm:order-none sm:col-auto sm:row-auto sm:px-0 sm:pb-0 sm:space-x-6 sm:gap-0">
        <NavLink to="/" className={navLinkClassName}>{t('Home')}</NavLink>
        <NavLink to="/samples" className={navLinkClassName}>{t('Samples')}</NavLink>
      </nav>
      <div className="flex shrink-0 items-center text-sm space-x-1 sm:mr-9 sm:space-x-2">
        <LanguageSelect />
        <a
          href="https://github.com/Bowen7/regex-vis"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="inline-flex items-center justify-center rounded-md hover:bg-accent py-2 h-8 w-8 ml-2">
            <GitHubLogoIcon className="w-4 h-4" />
          </div>
        </a>
        <ModeToggle />
      </div>
    </header>
  )
})

export default Header
