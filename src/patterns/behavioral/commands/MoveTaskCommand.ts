/**
 * PATTERN: Command (Behavioral) — Move variant
 *
 * Encapsulates moving a task between columns. `execute()` moves the task to the target
 * column and stores the updated task reference so `undo()` can move it back to its
 * original column — even if the service modifies the `updatedAt` timestamp on move.
 */

import type { Task, Column } from '../../../types/Task'
import { TaskService } from '../../structural/TaskService'
import type { Command } from '../CommandHistory'

export class MoveTaskCommand implements Command {
  description: string
  private task: Task
  private from: Column
  private to: Column
  private movedTask: Task | null = null
  private service: TaskService
  private onStateChange: (tasks: Task[]) => void

  constructor(task: Task, to: Column, service: TaskService, onStateChange: (tasks: Task[]) => void) {
    this.task = task
    this.from = task.column
    this.to = to
    this.service = service
    this.onStateChange = onStateChange
    const colLabel: Record<Column, string> = {
      todo: 'To Do',
      inprogress: 'In Progress',
      done: 'Done',
    }
    this.description = `Move "${task.title}" → ${colLabel[to]}`
  }

  execute(): void {
    this.movedTask = this.service.moveTask(this.task, this.to)
    this.onStateChange(this.service.getAllTasks())
  }

  undo(): void {
    const taskToUndo = this.movedTask ?? this.task
    this.service.moveTask(taskToUndo, this.from)
    this.onStateChange(this.service.getAllTasks())
  }
}
