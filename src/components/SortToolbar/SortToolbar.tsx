import type { SortStrategy } from '../../patterns/behavioral/SortStrategies'
import { sortStrategies } from '../../patterns/behavioral/SortStrategies'

interface SortToolbarProps {
  strategy: SortStrategy
  onChange: (strategy: SortStrategy) => void
}

export function SortToolbar({ strategy, onChange }: SortToolbarProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
        Sort
      </span>
      <div className="flex gap-1">
        {sortStrategies.map(s => (
          <button
            key={s.name}
            onClick={() => onChange(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              strategy.name === s.name
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
