import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useStore } from '@/store/useStore'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  Languages,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Users,
  BookOpen,
  FileText,
  Image,
  Mic,
  Volume2,
} from 'lucide-react'

export const Sidebar: React.FC = () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { sidebarOpen, user } = useStore()

  const isActive = (path: string) => location.pathname === path

  const mainLinks = [
    { to: '/', icon: Home, label: t('nav.home') },
    { to: '/translate', icon: Languages, label: t('nav.translate') },
    { to: '/academy', icon: GraduationCap, label: t('nav.academy') },
    { to: '/dashboard', icon: LayoutDashboard, label: t('nav.dashboard') },
  ]

  const adminLinks = user?.role === 'admin' ? [
    { to: '/admin', icon: Users, label: t('nav.admin') },
  ] : []

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => useStore.getState().setSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-50 overflow-y-auto"
            role="complementary"
            aria-label="Navigation sidebar"
          >
            <nav className="p-4 space-y-2">
              {mainLinks.map((link) => (
                <SidebarLink
                  key={link.to}
                  to={link.to}
                  icon={link.icon}
                  active={isActive(link.to)}
                >
                  {link.label}
                </SidebarLink>
              ))}
              
              {adminLinks.length > 0 && (
                <>
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                    <p className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                      Admin
                    </p>
                  </div>
                  {adminLinks.map((link) => (
                    <SidebarLink
                      key={link.to}
                      to={link.to}
                      icon={link.icon}
                      active={isActive(link.to)}
                    >
                      {link.label}
                    </SidebarLink>
                  ))}
                </>
              )}

              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <SidebarLink
                  to="/settings"
                  icon={Settings}
                  active={isActive('/settings')}
                >
                  {t('nav.settings')}
                </SidebarLink>
              </div>
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

interface SidebarLinkProps {
  to: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  active: boolean
  children: React.ReactNode
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ to, icon: Icon, active, children }) => {
  return (
    <Link
      to={to}
      className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors focus-visible-ring ${
        active
          ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
      }`}
    >
      <Icon size={20} />
      <span>{children}</span>
    </Link>
  )
}





