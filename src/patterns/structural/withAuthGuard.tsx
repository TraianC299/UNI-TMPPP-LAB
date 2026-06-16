/**
 * PATTERN: Decorator (Structural) — Auth Guard variant
 *
 * Attaches authentication behaviour to any component without modifying it. The HOC
 * intercepts rendering: if `isAuthenticated` is false it renders an access-denied screen
 * instead of the wrapped component. When true, it passes all non-auth props through
 * transparently. Stacking this with withLogging shows how multiple decorators compose.
 */

import type { ComponentType } from 'react'

export interface AuthProps {
  isAuthenticated: boolean
  onLogin: () => void
}

export function withAuthGuard<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P & AuthProps> {
  const WithAuthGuard = ({ isAuthenticated, onLogin, ...rest }: P & AuthProps) => {
    if (!isAuthenticated) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
          <div className="text-center max-w-sm mx-auto px-6">
            <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Required</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
              You need to sign in to access TaskBoard.
            </p>
            <button
              onClick={onLogin}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>
      )
    }

    return <WrappedComponent {...(rest as P)} />
  }

  WithAuthGuard.displayName = `WithAuthGuard(${WrappedComponent.displayName ?? WrappedComponent.name})`
  return WithAuthGuard
}
