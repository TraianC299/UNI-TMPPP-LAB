/**
 * PATTERN: Singleton (Creational)
 *
 * Ensures a class has only one instance and provides a global access point to it.
 * AppConfigStore holds theme, default priority, and display density. The private
 * constructor and static `getInstance()` prevent multiple instances from being created.
 * Any module can call `AppConfigStore.getInstance()` and operate on the same object
 * without prop drilling or React context.
 */

import type { AppConfig, Priority } from '../../types/Task'

const STORAGE_KEY = 'app-config'

const defaultConfig: AppConfig = {
  theme: 'light',
  defaultPriority: 'medium',
  displayDensity: 'comfortable',
}

export class AppConfigStore {
  private static instance: AppConfigStore | null = null
  private config: AppConfig
  private listeners: Array<(config: AppConfig) => void> = []

  private constructor() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      this.config = raw ? { ...defaultConfig, ...JSON.parse(raw) } : { ...defaultConfig }
    } catch {
      this.config = { ...defaultConfig }
    }
  }

  static getInstance(): AppConfigStore {
    if (!AppConfigStore.instance) {
      AppConfigStore.instance = new AppConfigStore()
    }
    return AppConfigStore.instance
  }

  getConfig(): AppConfig {
    return { ...this.config }
  }

  setTheme(theme: AppConfig['theme']): void {
    this.config = { ...this.config, theme }
    this.persist()
    this.notify()
  }

  setDefaultPriority(priority: Priority): void {
    this.config = { ...this.config, defaultPriority: priority }
    this.persist()
    this.notify()
  }

  setDisplayDensity(density: AppConfig['displayDensity']): void {
    this.config = { ...this.config, displayDensity: density }
    this.persist()
    this.notify()
  }

  subscribe(listener: (config: AppConfig) => void): () => void {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener)
    }
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.config))
  }

  private notify(): void {
    this.listeners.forEach(l => l(this.getConfig()))
  }
}
