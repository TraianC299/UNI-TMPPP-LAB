import { useState, useEffect, useCallback } from 'react'
import type { Task, AppEvent, Column, AppConfig } from './types/Task'
import { AppConfigStore } from './patterns/creational/AppConfigStore'
import { withAuthGuard } from './patterns/structural/withAuthGuard'
import { withLogging } from './patterns/structural/withLogging'
import type { SortStrategy } from './patterns/behavioral/SortStrategies'
import { sortStrategies } from './patterns/behavioral/SortStrategies'
import { useTasks } from './hooks/useTasks'
import { useCommands } from './hooks/useCommands'
import { useEventBus } from './hooks/useEventBus'
import { Board } from './components/Board/Board'
import { ActivityLog } from './components/ActivityLog/ActivityLog'
import { SortToolbar } from './components/SortToolbar/SortToolbar'
import { TaskWizard } from './components/TaskWizard/TaskWizard'
import { LoginScreen } from './components/LoginScreen/LoginScreen'
import './index.css'

// ─── Singleton config store (Singleton pattern) ───────────────────────────────
const configStore = AppConfigStore.getInstance()

// ─── Main app content (wrapped with Decorator HOCs below) ────────────────────
interface AppContentProps {
  tasks: Task[]
  onCreateTask: (task: Task) => void
  onDeleteTask: (task: Task) => void
  onMoveTask: (task: Task, to: Column) => void
  onUndo: () => void
  canUndo: boolean
  lastAction: string
  sortStrategy: SortStrategy
  onSortChange: (s: SortStrategy) => void
  config: AppConfig
  onThemeToggle: () => void
  onLogout: () => void
  events: AppEvent[]
}

function AppContent({
  tasks, onCreateTask, onDeleteTask, onMoveTask,
  onUndo, canUndo, lastAction,
  sortStrategy, onSortChange,
  config, onThemeToggle, onLogout,
  events,
}: AppContentProps) {
  const [showWizard, setShowWizard] = useState(false)
  const compact = config.displayDensity === 'compact'

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* ── Header ── */}
      <header className="sticky top-0 z-30 bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-6 h-14 flex items-center gap-3">
          {/* Logo */}
          <div className="flex items-center gap-2 mr-2 shrink-0">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <span className="font-bold text-gray-900 dark:text-white tracking-tight text-sm">TaskBoard</span>
          </div>

          {/* Undo */}
          <div className="flex items-center gap-2">
            <button
              onClick={onUndo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z / Cmd+Z)"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors disabled:opacity-35 disabled:cursor-not-allowed bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
              Undo
            </button>
            {lastAction && canUndo && (
              <span className="text-[10px] text-gray-400 dark:text-gray-500 max-w-35 truncate hidden lg:block">
                {lastAction}
              </span>
            )}
          </div>

          <div className="flex-1" />

          {/* Density picker */}
          <div className="hidden md:flex items-center gap-0.5 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {(['compact', 'comfortable', 'spacious'] as AppConfig['displayDensity'][]).map(d => (
              <button
                key={d}
                onClick={() => configStore.setDisplayDensity(d)}
                className={`px-2.5 py-1 rounded-md text-[10px] font-medium capitalize transition-colors ${
                  config.displayDensity === d
                    ? 'bg-white dark:bg-gray-600 text-gray-800 dark:text-gray-100 shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Theme toggle */}
          <button
            onClick={onThemeToggle}
            title={config.theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            {config.theme === 'dark' ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* New Task */}
          <button
            onClick={() => setShowWizard(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Task
          </button>

          {/* Logout */}
          <button
            onClick={onLogout}
            title="Logout"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </header>

      {/* ── Toolbar row ── */}
      <div className="max-w-screen-2xl mx-auto w-full px-6 py-3 flex items-center justify-between gap-4">
        <SortToolbar strategy={sortStrategy} onChange={onSortChange} />
        <span className="text-xs text-gray-400 dark:text-gray-600 shrink-0">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* ── Board + Activity ── */}
      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-6 pb-6 flex gap-4" style={{ minHeight: 0 }}>
        <div className="flex-1 min-w-0">
          <Board
            tasks={tasks}
            sortStrategy={sortStrategy}
            onMove={onMoveTask}
            onDelete={onDeleteTask}
            compact={compact}
          />
        </div>
        <aside className="w-64 shrink-0" style={{ height: 'calc(100vh - 7.5rem)' }}>
          <ActivityLog events={events} />
        </aside>
      </main>

      {/* ── Task creation wizard ── */}
      {showWizard && (
        <TaskWizard
          onSubmit={onCreateTask}
          onClose={() => setShowWizard(false)}
        />
      )}
    </div>
  )
}

// ── Apply HOC decorators ──────────────────────────────────────────────────────
// withLogging adds render tracing; withAuthGuard gates access behind auth check
const GuardedApp = withAuthGuard(withLogging(AppContent))

// ─── Root component ───────────────────────────────────────────────────────────
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showLogin, setShowLogin] = useState(true)   // show login immediately on load
  const [config, setConfig] = useState(() => configStore.getConfig())
  const [sortStrategy, setSortStrategy] = useState<SortStrategy>(sortStrategies[0])

  const { tasks, createTask, deleteTask, moveTask, undo } = useTasks()
  const { canUndo, lastAction } = useCommands()
  const { events } = useEventBus()

  // Subscribe to Singleton config changes
  useEffect(() => configStore.subscribe(setConfig), [])

  // Sync dark class to <html> (Singleton → DOM)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', config.theme === 'dark')
  }, [config.theme])

  // Global Ctrl+Z / Cmd+Z
  const handleUndo = useCallback(() => { if (canUndo) undo() }, [canUndo, undo])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        handleUndo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleUndo])

  return (
    <>
      {/* GuardedApp: when isAuthenticated=false, shows Access Required UI */}
      <GuardedApp
        isAuthenticated={isAuthenticated}
        onLogin={() => setShowLogin(true)}
        tasks={tasks}
        onCreateTask={createTask}
        onDeleteTask={deleteTask}
        onMoveTask={moveTask}
        onUndo={handleUndo}
        canUndo={canUndo}
        lastAction={lastAction}
        sortStrategy={sortStrategy}
        onSortChange={setSortStrategy}
        config={config}
        onThemeToggle={() => configStore.setTheme(config.theme === 'dark' ? 'light' : 'dark')}
        onLogout={() => { setIsAuthenticated(false); setShowLogin(true) }}
        events={events}
      />

      {/* Login modal (shown on load and after logout) */}
      {showLogin && (
        <LoginScreen
          onSuccess={() => {
            setIsAuthenticated(true)
            setShowLogin(false)
          }}
        />
      )}
    </>
  )
}
