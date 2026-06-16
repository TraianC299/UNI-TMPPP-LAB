/**
 * PATTERN: Strategy (Behavioral)
 *
 * Defines a family of algorithms, encapsulates each one, and makes them interchangeable.
 * SortStrategy is the interface; concrete classes implement different orderings. The Board
 * receives the active strategy as a prop and calls `.sort()` — it has no idea which
 * algorithm is running. The SortToolbar dropdown lets users swap strategies at runtime
 * without any changes to the Board or TaskCard components.
 */

import type { Task } from '../../types/Task'

export interface SortStrategy {
  name: string
  label: string
  sort(tasks: Task[]): Task[]
}

const priorityRank: Record<string, number> = { high: 0, medium: 1, low: 2 }

export class SortByDueDateStrategy implements SortStrategy {
  name = 'dueDate'
  label = 'Due Date'

  sort(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
    })
  }
}

export class SortByPriorityStrategy implements SortStrategy {
  name = 'priority'
  label = 'Priority'

  sort(tasks: Task[]): Task[] {
    return [...tasks].sort(
      (a, b) => (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1)
    )
  }
}

export class SortByAlphabeticalStrategy implements SortStrategy {
  name = 'alphabetical'
  label = 'Alphabetical'

  sort(tasks: Task[]): Task[] {
    return [...tasks].sort((a, b) => a.title.localeCompare(b.title))
  }
}

export const sortStrategies: SortStrategy[] = [
  new SortByPriorityStrategy(),
  new SortByDueDateStrategy(),
  new SortByAlphabeticalStrategy(),
]
