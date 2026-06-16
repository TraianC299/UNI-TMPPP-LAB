/**
 * PATTERN: Adapter (Structural)
 *
 * Converts the raw localStorage API into a typed, domain-specific interface so the
 * rest of the app never touches localStorage directly. If the storage mechanism changes
 * (IndexedDB, remote API) only this file needs to change — all consumers keep using
 * the same `StorageAdapter` interface.
 */

import type { Task } from '../../types/Task'

const TASKS_KEY = 'tasks'

export interface StorageAdapter {
  getAll(): Task[]
  save(task: Task): void
  update(task: Task): void
  delete(id: string): void
}

export class LocalStorageAdapter implements StorageAdapter {
  private key: string

  constructor(key: string = TASKS_KEY) {
    this.key = key
  }

  getAll(): Task[] {
    try {
      const raw = localStorage.getItem(this.key)
      return raw ? (JSON.parse(raw) as Task[]) : []
    } catch {
      return []
    }
  }

  save(task: Task): void {
    const tasks = this.getAll()
    tasks.push(task)
    localStorage.setItem(this.key, JSON.stringify(tasks))
  }

  update(task: Task): void {
    const tasks = this.getAll()
    const idx = tasks.findIndex(t => t.id === task.id)
    if (idx !== -1) {
      tasks[idx] = { ...task, updatedAt: new Date().toISOString() }
    } else {
      tasks.push(task)
    }
    localStorage.setItem(this.key, JSON.stringify(tasks))
  }

  delete(id: string): void {
    const tasks = this.getAll().filter(t => t.id !== id)
    localStorage.setItem(this.key, JSON.stringify(tasks))
  }
}
