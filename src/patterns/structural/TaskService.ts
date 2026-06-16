/**
 * PATTERN: Facade (Structural)
 *
 * Provides a simplified, unified interface to a complex subsystem. TaskService is the
 * single entry point for all task operations. Internally it coordinates the
 * LocalStorageAdapter (persistence), EventBus (notifications), and TaskFactory
 * (object creation). Consumers call `createTask`, `deleteTask`, `moveTask` — they
 * never know about the adapter or event bus.
 */

import type { Task, Column } from '../../types/Task'
import { LocalStorageAdapter } from './LocalStorageAdapter'
import { EventBus } from '../behavioral/EventBus'

export class TaskService {
  private adapter: LocalStorageAdapter
  private eventBus: EventBus

  constructor(adapter: LocalStorageAdapter, eventBus: EventBus) {
    this.adapter = adapter
    this.eventBus = eventBus
  }

  getAllTasks(): Task[] {
    return this.adapter.getAll()
  }

  createTask(task: Task): Task {
    this.adapter.save(task)
    this.eventBus.publish('task:created', { task })
    return task
  }

  deleteTask(task: Task): void {
    this.adapter.delete(task.id)
    this.eventBus.publish('task:deleted', { task })
  }

  moveTask(task: Task, to: Column): Task {
    const from = task.column
    const updated: Task = { ...task, column: to, updatedAt: new Date().toISOString() }
    this.adapter.update(updated)
    this.eventBus.publish('task:moved', { task: updated, from, to })
    return updated
  }

  restoreTask(task: Task): void {
    this.adapter.update(task)
  }

  filterTasks(tasks: Task[], column?: Column): Task[] {
    if (!column) return tasks
    return tasks.filter(t => t.column === column)
  }
}
