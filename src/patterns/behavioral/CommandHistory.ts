/**
 * PATTERN: Command (Behavioral)
 *
 * Encapsulates a request as an object, allowing parameterization, queueing, and undo.
 * The Command interface mandates `execute()` and `undo()`. CommandHistory is the invoker:
 * it executes commands and maintains a stack so any command can be reversed. Ctrl+Z and
 * the visible Undo button both call `commandHistory.undo()`, which pops and reverses the
 * last command regardless of what that command actually does.
 */

export interface Command {
  description: string
  execute(): void
  undo(): void
}

export class CommandHistory {
  private history: Command[] = []
  private listeners: Array<(history: Command[]) => void> = []

  execute(command: Command): void {
    command.execute()
    this.history.push(command)
    this.notify()
  }

  undo(): void {
    const command = this.history.pop()
    if (command) {
      command.undo()
      this.notify()
    }
  }

  canUndo(): boolean {
    return this.history.length > 0
  }

  getLastDescription(): string {
    return this.history[this.history.length - 1]?.description ?? ''
  }

  subscribe(listener: (history: Command[]) => void): () => void {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener)
    }
  }

  private notify(): void {
    this.listeners.forEach(l => l([...this.history]))
  }
}
