import type { Task, Column, TaskType, Priority } from '../../types/Task'

interface TaskCardProps {
  task: Task
  onMove: (task: Task, to: Column) => void
  onDelete: (task: Task) => void
  compact?: boolean
}

const COLUMNS: Column[] = ['todo', 'inprogress', 'done']

const TYPE_STYLES: Record<TaskType, { label: string; classes: string }> = {
  basic:     { label: 'Basic',     classes: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' },
  urgent:    { label: 'Urgent',    classes: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' },
  recurring: { label: 'Recurring', classes: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300' },
}

const PRIORITY_STYLES: Record<Priority, { label: string; classes: string; dot: string }> = {
  high:   { label: 'High',   classes: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400',       dot: 'bg-red-500' },
  medium: { label: 'Med',    classes: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400' },
  low:    { label: 'Low',    classes: 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400', dot: 'bg-green-500' },
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function isOverdue(dueDate: string): boolean {
  return new Date(dueDate) < new Date()
}

export function TaskCard({ task, onMove, onDelete, compact }: TaskCardProps) {
  const colIdx = COLUMNS.indexOf(task.column)
  const type = TYPE_STYLES[task.type]
  const prio = PRIORITY_STYLES[task.priority]
  const overdue = task.dueDate && isOverdue(task.dueDate)

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow p-4">
      <div className="flex items-center gap-1.5 mb-2.5">
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide ${type.classes}`}>
          {type.label}
        </span>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${prio.classes}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${prio.dot}`} />
          {prio.label}
        </span>
        <div className="flex-1" />
        <button
          onClick={() => onDelete(task)}
          className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 flex items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
          title="Delete task"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug mb-1">
        {task.title}
      </h3>

      {!compact && task.description && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">
          {task.description}
        </p>
      )}

      {task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {task.tags.map(tag => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-md">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {task.dueDate && (
        <div className={`flex items-center gap-1 text-xs mb-3 ${overdue ? 'text-red-500' : 'text-gray-400 dark:text-gray-500'}`}>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {overdue ? 'Overdue · ' : ''}{formatDate(task.dueDate)}
        </div>
      )}

      <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-gray-50 dark:border-gray-700">
        <button
          onClick={() => onMove(task, COLUMNS[colIdx - 1])}
          disabled={colIdx === 0}
          className="flex-1 py-1 text-xs font-medium rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-700 flex items-center justify-center gap-1"
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <button
          onClick={() => onMove(task, COLUMNS[colIdx + 1])}
          disabled={colIdx === COLUMNS.length - 1}
          className="flex-1 py-1 text-xs font-medium rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:text-indigo-300 dark:hover:bg-indigo-900/20 flex items-center justify-center gap-1"
        >
          Move
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}
