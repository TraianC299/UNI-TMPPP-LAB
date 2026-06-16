/**
 * PATTERN: Observer (Behavioral)
 *
 * Defines a one-to-many dependency: when one object changes state, all registered
 * dependents are notified automatically. EventBus implements this as a typed pub/sub
 * system. Components subscribe to specific event types (or '*' for all); when a task
 * action occurs, subscribers receive an AppEvent with full payload. The ActivityLog
 * subscribes to '*' and renders a live feed of all task operations.
 */

import type { AppEvent, EventType, Task, Column } from '../../types/Task'

export type EventPayload = { task: Task; from?: Column; to?: Column }
type Subscriber = (event: AppEvent) => void

export class EventBus {
  private subscribers: Map<EventType | '*', Subscriber[]> = new Map()
  private history: AppEvent[] = []

  publish(type: EventType, payload: EventPayload): void {
    const event: AppEvent = { type, payload, timestamp: new Date().toISOString() }
    this.history.unshift(event)
    if (this.history.length > 100) this.history.pop()

    const typeSubs = this.subscribers.get(type) ?? []
    const wildcardSubs = this.subscribers.get('*') ?? []
    ;[...typeSubs, ...wildcardSubs].forEach(sub => sub(event))
  }

  subscribe(type: EventType | '*', subscriber: Subscriber): () => void {
    if (!this.subscribers.has(type)) this.subscribers.set(type, [])
    this.subscribers.get(type)!.push(subscriber)
    return () => {
      const subs = this.subscribers.get(type) ?? []
      this.subscribers.set(type, subs.filter(s => s !== subscriber))
    }
  }

  getHistory(): AppEvent[] {
    return [...this.history]
  }
}
