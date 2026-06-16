import { useState, useEffect } from 'react'
import type { AppEvent } from '../types/Task'
import { eventBus } from '../appState'

export function useEventBus() {
  const [events, setEvents] = useState<AppEvent[]>(() => eventBus.getHistory())

  useEffect(() => {
    return eventBus.subscribe('*', () => {
      setEvents(eventBus.getHistory())
    })
  }, [])

  return { events }
}
