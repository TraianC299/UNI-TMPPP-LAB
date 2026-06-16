import { useState, useCallback } from 'react'
import type { Task, Column } from '../types/Task'
import { taskService, commandHistory } from '../appState'
import { CreateTaskCommand } from '../patterns/behavioral/commands/CreateTaskCommand'
import { DeleteTaskCommand } from '../patterns/behavioral/commands/DeleteTaskCommand'
import { MoveTaskCommand } from '../patterns/behavioral/commands/MoveTaskCommand'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => taskService.getAllTasks())

  const createTask = useCallback((task: Task) => {
    const command = new CreateTaskCommand(task, taskService, setTasks)
    commandHistory.execute(command)
  }, [])

  const deleteTask = useCallback((task: Task) => {
    const command = new DeleteTaskCommand(task, taskService, setTasks)
    commandHistory.execute(command)
  }, [])

  const moveTask = useCallback((task: Task, to: Column) => {
    const command = new MoveTaskCommand(task, to, taskService, setTasks)
    commandHistory.execute(command)
  }, [])

  const undo = useCallback(() => {
    commandHistory.undo()
  }, [])

  return { tasks, createTask, deleteTask, moveTask, undo }
}
