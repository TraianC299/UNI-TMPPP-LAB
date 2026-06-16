export type TaskType = 'basic' | 'urgent' | 'recurring'
export type Priority = 'low' | 'medium' | 'high'
export type Column = 'todo' | 'inprogress' | 'done'

export interface Task {
  id: string
  title: string
  description: string
  type: TaskType
  priority: Priority
  column: Column
  tags: string[]
  dueDate: string | null
  createdAt: string
  updatedAt: string
}

export interface AppConfig {
  theme: 'light' | 'dark'
  defaultPriority: Priority
  displayDensity: 'compact' | 'comfortable' | 'spacious'
}

export type EventType = 'task:created' | 'task:deleted' | 'task:moved' | 'task:updated'

export interface AppEvent {
  type: EventType
  payload: {
    task: Task
    from?: Column
    to?: Column
  }
  timestamp: string
}
