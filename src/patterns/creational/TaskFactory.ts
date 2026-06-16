/**
 * PATTERN: Factory Method (Creational)
 *
 * Defines an interface for creating objects but lets the factory decide which concrete
 * class to instantiate. Each static method encapsulates the type-specific defaults
 * (priority, tags, badge color meaning) so callers never manually set those fields.
 * The unified `create(type, config)` entry point dispatches to the right factory method.
 */

import type { Task, TaskType, Priority, Column } from '../../types/Task'

export interface TaskConfig {
  title: string
  description?: string
  priority?: Priority
  column?: Column
  tags?: string[]
  dueDate?: string | null
}

export class TaskFactory {
  private static generateId(): string {
    return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  }

  private static now(): string {
    return new Date().toISOString()
  }

  static createBasicTask(config: TaskConfig): Task {
    return {
      id: this.generateId(),
      type: 'basic',
      title: config.title,
      description: config.description ?? '',
      priority: config.priority ?? 'medium',
      column: config.column ?? 'todo',
      tags: config.tags ?? [],
      dueDate: config.dueDate ?? null,
      createdAt: this.now(),
      updatedAt: this.now(),
    }
  }

  static createUrgentTask(config: TaskConfig): Task {
    return {
      id: this.generateId(),
      type: 'urgent',
      title: config.title,
      description: config.description ?? '',
      priority: config.priority ?? 'high',
      column: config.column ?? 'todo',
      tags: config.tags ?? ['urgent'],
      dueDate: config.dueDate ?? null,
      createdAt: this.now(),
      updatedAt: this.now(),
    }
  }

  static createRecurringTask(config: TaskConfig): Task {
    return {
      id: this.generateId(),
      type: 'recurring',
      title: config.title,
      description: config.description ?? '',
      priority: config.priority ?? 'low',
      column: config.column ?? 'todo',
      tags: config.tags ?? ['recurring'],
      dueDate: config.dueDate ?? null,
      createdAt: this.now(),
      updatedAt: this.now(),
    }
  }

  static create(type: TaskType, config: TaskConfig): Task {
    switch (type) {
      case 'basic':
        return this.createBasicTask(config)
      case 'urgent':
        return this.createUrgentTask(config)
      case 'recurring':
        return this.createRecurringTask(config)
    }
  }
}
