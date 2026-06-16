/**
 * Module-level singletons shared across the entire app.
 * Initialised once when the module loads; hooks import from here instead of
 * each constructing their own instances.
 */

import { LocalStorageAdapter } from './patterns/structural/LocalStorageAdapter'
import { EventBus } from './patterns/behavioral/EventBus'
import { TaskService } from './patterns/structural/TaskService'
import { CommandHistory } from './patterns/behavioral/CommandHistory'

export const adapter = new LocalStorageAdapter()
export const eventBus = new EventBus()
export const taskService = new TaskService(adapter, eventBus)
export const commandHistory = new CommandHistory()
