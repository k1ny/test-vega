import { useMemo } from 'react'
import { useLatest } from './use-latest'

export const useEvent = <T extends (...args: any[]) => any>(
  callback: T,
): T => {
  const callbackRef = useLatest(callback)

  return useMemo(
    () =>
      ((...args: Parameters<T>) => callbackRef.current(...args)) as T,
    [callbackRef],
  )
}
