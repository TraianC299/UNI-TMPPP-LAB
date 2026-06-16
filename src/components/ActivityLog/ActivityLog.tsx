import type { ReactNode } from 'react'
import type { AppEvent, EventType } from '../../types/Task'

interface ActivityLogProps {
  events: AppEvent[]
}

const EVENT_META: Record<EventType, { icon: ReactNode; color: string; verb: string }> = {
  'task:created': {
    verb: 'created',
    color: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
    ),
  },
  'task:deleted': {
    verb: 'deleted',
    color: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
    ),
  },
  'task:moved': {
    verb: 'moved',
    color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  'task:updated': {
    verb: 'updated',
    color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20',
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
}

const COL_LABEL: Record<string, string> = {
  todo: 'To Do',
  inprogress: 'In Progress',
  done: 'Done',
}

function timeAgo(ts: string): string {
  const seconds = Math.floor((Date.now() - new Date(ts).getTime()) / 1000)
  if (seconds < 60) return `${seconds}s ago`
  const mins = Math.floor(seconds / 60)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  return `${hrs}h ago`
}

function EventItem({ event }: { event: AppEvent }) {
  const meta = EVENT_META[event.type]
  const { task, from, to } = event.payload

  let detail = `"${task.title}"`
  if (event.type === 'task:moved' && from && to) {
    detail += ` · ${COL_LABEL[from]} → ${COL_LABEL[to]}`
  }

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
      <div className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${meta.color}`}>
        {meta.icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-700 dark:text-gray-300 font-medium truncate">{detail}</p>
        <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 capitalize">
          {meta.verb} · {timeAgo(event.timestamp)}
        </p>
      </div>
    </div>
  )
}

export function ActivityLog({ events }: ActivityLogProps) {
  return (
    <div className="flex flex-col bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm h-full min-h-0">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100 dark:border-gray-700 shrink-0">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Activity</h2>
        {events.length > 0 && (
          <span className="ml-auto text-[10px] font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-full">
            {events.length}
          </span>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-1">
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-gray-400 dark:text-gray-600">
            <svg className="w-8 h-8 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-xs">No activity yet</p>
          </div>
        ) : (
          events.map((event, i) => <EventItem key={i} event={event} />)
        )}
      </div>
    </div>
  )
}
