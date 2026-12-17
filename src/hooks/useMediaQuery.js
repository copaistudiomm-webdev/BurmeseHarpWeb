import { useCallback, useSyncExternalStore } from 'react'

function getMatchMedia(query) {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null
  }

  return window.matchMedia(query)
}

/**
 * Subscribes to a CSS media query using window.matchMedia and returns whether
 * the current viewport matches. Built on useSyncExternalStore for StrictMode
 * safety, clean listener cleanup, and React 19 compatibility.
 */
export function useMediaQuery(query, defaultValue = false) {
  const subscribe = useCallback(
    (onStoreChange) => {
      const mediaQueryList = getMatchMedia(query)

      if (!mediaQueryList) {
        return () => {}
      }

      if (typeof mediaQueryList.addEventListener === 'function') {
        mediaQueryList.addEventListener('change', onStoreChange)
        return () => mediaQueryList.removeEventListener('change', onStoreChange)
      }

      mediaQueryList.addListener(onStoreChange)
      return () => mediaQueryList.removeListener(onStoreChange)
    },
    [query],
  )

  const getSnapshot = useCallback(() => {
    const mediaQueryList = getMatchMedia(query)
    return mediaQueryList ? mediaQueryList.matches : defaultValue
  }, [query, defaultValue])

  const getServerSnapshot = useCallback(() => defaultValue, [defaultValue])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
