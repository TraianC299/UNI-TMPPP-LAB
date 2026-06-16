/**
 * PATTERN: Command (Behavioral) — Create variant
 *
 * Encapsulates task creation as a reversible command object. `execute()` calls the
 * service and refreshes state; `undo()` deletes the task that was created. The command
 * stores a reference to the created task so undo knows exactly which task to remove.
 */

import type { Task } from '../../../types/Task'
import { TaskService } from '../../structural/TaskService'
import type { Command } from '../CommandHistory'

export class CreateTaskCommand implements Command {
  description: string
  private createdTask: Task
  private service: TaskService
  private onStateChange: (tasks: Task[]) => void

  constructor(task: Task, service: TaskService, onStateChange: (tasks: Task[]) => void) {
    this.createdTask = task
    this.service = service
    this.onStateChange = onStateChange
    this.description = `Create "${task.title}"`
  }

  execute(): void {
    this.service.createTask(this.createdTask)
    this.onStateChange(this.service.getAllTasks())
  }

  undo(): void {
    this.service.deleteTask(this.createdTask)
    this.onStateChange(this.service.getAllTasks())
  }
}
