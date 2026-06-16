/**
 * PATTERN: Decorator (Structural) — Logging variant
 *
 * A second Decorator HOC demonstrating that multiple decorators can be composed.
 * withLogging wraps any component and logs each render with a timestamp and cumulative
 * render count to the browser console. It adds observability without touching the
 * wrapped component's implementation.
 */

import { useEffect, useRef } from 'react'
import type { ComponentType } from 'react'

export function withLogging<P extends object>(
  WrappedComponent: ComponentType<P>
): ComponentType<P> {
  const WithLogging = (props: P) => {
    const renderCount = useRef(0)
    renderCount.current += 1

    const name = WrappedComponent.displayName ?? WrappedComponent.name ?? 'Component'

    useEffect(() => {
      console.log(`[withLogging] <${name}> render #${renderCount.current}`, {
        timestamp: new Date().toISOString(),
        props,
      })
    })

    return <WrappedComponent {...props} />
  }

  const name = WrappedComponent.displayName ?? WrappedComponent.name ?? 'Component'
  WithLogging.displayName = `WithLogging(${name})`
  return WithLogging
}
