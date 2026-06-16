import type { Task, Column } from '../../types/Task'
import { TaskCard } from '../TaskCard/TaskCard'
import type { SortStrategy } from '../../patterns/behavioral/SortStrategies'

interface BoardProps {
  tasks: Task[]
  sortStrategy: SortStrategy
  onMove: (task: Task, to: Column) => void
  onDelete: (task: Task) => void
  compact: boolean
}

interface ColumnConfig {
  id: Column
  label: string
  dot: string
  header: string
  empty: string
}

const COLUMNS: ColumnConfig[] = [
  { id: 'todo',       label: 'To Do',       dot: 'bg-slate-400',  header: 'bg-slate-50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-700',   empty: 'text-slate-400' },
  { id: 'inprogress', label: 'In Progress', dot: 'bg-amber-400',  header: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-700/50', empty: 'text-amber-400' },
  { id: 'done',       label: 'Done',        dot: 'bg-emerald-400', header: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-700/50', empty: 'text-emerald-400' },
]

function BoardColumn({ config, tasks, onMove, onDelete, compact }: {
  config: ColumnConfig
  tasks: Task[]
  onMove: (task: Task, to: Column) => void
  onDelete: (task: Task) => void
  compact: boolean
}) {
  return (
    <div className="flex flex-col min-h-0 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800">
      <div className={`flex items-center gap-2.5 px-4 py-3 rounded-t-2xl border-b ${config.header}`}>
        <span className={`w-2.5 h-2.5 rounded-full ${config.dot}`} />
        <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200">{config.label}</h2>
        <span className="ml-auto text-xs font-medium bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full border border-gray-100 dark:border-gray-700 shadow-sm">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2.5 min-h-50">
        {tasks.length === 0 ? (
          <div className={`flex flex-col items-center justify-center h-28 ${config.empty} select-none`}>
            <svg className="w-7 h-7 mb-1.5 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-xs opacity-50">No tasks</p>
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard key={task.id} task={task} onMove={onMove} onDelete={onDelete} compact={compact} />
          ))
        )}
      </div>
    </div>
  )
}

export function Board({ tasks, sortStrategy, onMove, onDelete, compact }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-4 h-full">
      {COLUMNS.map(col => {
        const colTasks = sortStrategy.sort(tasks.filter(t => t.column === col.id))
        return (
          <BoardColumn
            key={col.id}
            config={col}
            tasks={colTasks}
            onMove={onMove}
            onDelete={onDelete}
            compact={compact}
          />
        )
      })}
    </div>
  )
}
