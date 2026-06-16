import { useRef, useState } from 'react'
import type { Task, TaskType, Priority } from '../../types/Task'
import { TaskBuilder } from '../../patterns/creational/TaskBuilder'

interface TaskWizardProps {
  onSubmit: (task: Task) => void
  onClose: () => void
}

const STEPS = ['Type & Title', 'Details', 'Tags & Date'] as const
type Step = 0 | 1 | 2

const TYPE_OPTIONS: { type: TaskType; label: string; description: string; color: string }[] = [
  { type: 'basic',     label: 'Basic',     description: 'Standard task',             color: 'border-blue-400 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300' },
  { type: 'urgent',    label: 'Urgent',    description: 'High priority, act now',    color: 'border-rose-400 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300' },
  { type: 'recurring', label: 'Recurring', description: 'Repeating responsibility',  color: 'border-purple-400 bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300' },
]

const PRIORITY_OPTIONS: { value: Priority; label: string; color: string }[] = [
  { value: 'low',    label: 'Low',    color: 'border-green-400 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' },
  { value: 'medium', label: 'Medium', color: 'border-amber-400 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300' },
  { value: 'high',   label: 'High',   color: 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300' },
]

export function TaskWizard({ onSubmit, onClose }: TaskWizardProps) {
  const builder = useRef(new TaskBuilder())
  const [step, setStep] = useState<Step>(0)

  // Step 1
  const [title, setTitle] = useState('')
  const [type, setType] = useState<TaskType>('basic')

  // Step 2
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')

  // Step 3
  const [tagInput, setTagInput] = useState('')
  const [dueDate, setDueDate] = useState('')

  const [error, setError] = useState('')

  const goNext = () => {
    if (step === 0) {
      if (!title.trim()) { setError('Title is required'); return }
      builder.current.setTitle(title).setType(type)
    }
    if (step === 1) {
      builder.current.setDescription(description).setPriority(priority)
    }
    setError('')
    setStep(s => (s + 1) as Step)
  }

  const goBack = () => {
    setError('')
    setStep(s => (s - 1) as Step)
  }

  const handleSubmit = () => {
    const tags = tagInput.split(',').map(t => t.trim()).filter(Boolean)
    builder.current.setTags(tags).setDueDate(dueDate || null)
    try {
      const task = builder.current.build()
      onSubmit(task)
      onClose()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to create task')
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg border border-gray-100 dark:border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-700">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">New Task</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Step {step + 1} of {STEPS.length} — {STEPS[step]}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Step indicators */}
        <div className="flex px-6 pt-4 gap-2">
          {STEPS.map((label, i) => (
            <div key={label} className="flex-1">
              <div className={`h-1 rounded-full transition-colors ${i <= step ? 'bg-indigo-600' : 'bg-gray-100 dark:bg-gray-700'}`} />
              <p className={`text-[10px] mt-1 font-medium ${i === step ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'}`}>{label}</p>
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="px-6 py-5 min-h-65">
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Task title *</label>
                <input
                  autoFocus
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && goNext()}
                  placeholder="What needs to be done?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Task type</label>
                <div className="grid grid-cols-3 gap-2">
                  {TYPE_OPTIONS.map(opt => (
                    <button
                      key={opt.type}
                      onClick={() => setType(opt.type)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${type === opt.type ? opt.color + ' border-current' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}
                    >
                      <p className={`text-xs font-bold ${type === opt.type ? '' : 'text-gray-700 dark:text-gray-300'}`}>{opt.label}</p>
                      <p className={`text-[10px] mt-0.5 ${type === opt.type ? 'opacity-80' : 'text-gray-400'}`}>{opt.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
                <textarea
                  autoFocus
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Add more context…"
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                <div className="grid grid-cols-3 gap-2">
                  {PRIORITY_OPTIONS.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setPriority(opt.value)}
                      className={`py-2.5 rounded-xl border-2 text-sm font-semibold transition-all ${priority === opt.value ? opt.color + ' border-current' : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:border-gray-300 dark:hover:border-gray-600'}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Tags</label>
                <input
                  autoFocus
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  placeholder="design, frontend, api  (comma-separated)"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Due date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={e => setDueDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-sm"
                />
              </div>

              {/* Preview */}
              <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">Preview</p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{title}</p>
                <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 capitalize">{type} · {priority} priority</p>
              </div>
            </div>
          )}

          {error && (
            <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={step === 0 ? onClose : goBack}
            className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
          >
            {step === 0 ? 'Cancel' : '← Back'}
          </button>
          {step < 2 ? (
            <button
              onClick={goNext}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
            >
              Next →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
            >
              Create Task
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
