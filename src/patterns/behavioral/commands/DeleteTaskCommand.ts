/**
 * PATTERN: Command (Behavioral) — Delete variant
 *
 * Encapsulates task deletion as a reversible command. `execute()` removes the task;
 * `undo()` restores it via `restoreTask`, which upserts the original task back into
 * storage — preserving the exact state it was in before deletion.
 */

import type { Task } from '../../../types/Task'
import { TaskService } from '../../structural/TaskService'
import type { Command } from '../CommandHistory'

export class DeleteTaskCommand implements Command {
  description: string
  private task: Task
  private service: TaskService
  private onStateChange: (tasks: Task[]) => void

  constructor(task: Task, service: TaskService, onStateChange: (tasks: Task[]) => void) {
    this.task = task
    this.service = service
    this.onStateChange = onStateChange
    this.description = `Delete "${task.title}"`
  }

  execute(): void {
    this.service.deleteTask(this.task)
    this.onStateChange(this.service.getAllTasks())
  }

  undo(): void {
    this.service.restoreTask(this.task)
    this.onStateChange(this.service.getAllTasks())
  }
}
