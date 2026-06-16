import { useState, useEffect } from 'react'
import { commandHistory } from '../appState'

export function useCommands() {
  const [canUndo, setCanUndo] = useState(() => commandHistory.canUndo())
  const [lastAction, setLastAction] = useState(() => commandHistory.getLastDescription())

  useEffect(() => {
    return commandHistory.subscribe(history => {
      setCanUndo(history.length > 0)
      setLastAction(history[history.length - 1]?.description ?? '')
    })
  }, [])

  return { canUndo, lastAction }
}
