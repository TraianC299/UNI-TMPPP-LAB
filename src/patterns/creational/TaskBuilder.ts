/**
 * PATTERN: Builder (Creational)
 *
 * Separates the construction of a complex object from its representation by letting the
 * same construction process create different configurations step by step. TaskBuilder
 * accumulates fields across the 3-step wizard — each step calls fluent setters — and
 * `.build()` delegates final assembly to TaskFactory, validating required fields first.
 */

import type { Task, TaskType, Priority, Column } from '../../types/Task'
import { TaskFactory } from './TaskFactory'

export class TaskBuilder {
  private _title: string = ''
  private _type: TaskType = 'basic'
  private _description: string = ''
  private _priority: Priority = 'medium'
  private _column: Column = 'todo'
  private _tags: string[] = []
  private _dueDate: string | null = null

  setTitle(title: string): this {
    this._title = title
    return this
  }

  setType(type: TaskType): this {
    this._type = type
    return this
  }

  setDescription(description: string): this {
    this._description = description
    return this
  }

  setPriority(priority: Priority): this {
    this._priority = priority
    return this
  }

  setColumn(column: Column): this {
    this._column = column
    return this
  }

  setTags(tags: string[]): this {
    this._tags = tags
    return this
  }

  setDueDate(dueDate: string | null): this {
    this._dueDate = dueDate
    return this
  }

  getType(): TaskType {
    return this._type
  }

  reset(): this {
    this._title = ''
    this._type = 'basic'
    this._description = ''
    this._priority = 'medium'
    this._column = 'todo'
    this._tags = []
    this._dueDate = null
    return this
  }

  build(): Task {
    if (!this._title.trim()) throw new Error('Task title is required')
    return TaskFactory.create(this._type, {
      title: this._title,
      description: this._description,
      priority: this._priority,
      column: this._column,
      tags: this._tags,
      dueDate: this._dueDate,
    })
  }
}
