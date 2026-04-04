import type { Ref, RefCallback } from 'react'

export type PossibleRef<T> = React.Ref<T> | undefined

export function assignRef<T>(
  ref: Ref<T> | null | undefined,
  value: T | null,
): ReturnType<RefCallback<T>> {
  if (typeof ref === 'function') {
    return ref(value)
  } else if (ref) {
    ref.current = value
  }
}

export function mergeRefs<T>(
  ...refs: PossibleRef<T>[]
): React.RefCallback<T> {
  return (node) => {
    let hasCleanup = false
    const cleanups = refs.map((ref) => {
      const cleanup = assignRef(ref, node)
      if (!hasCleanup && typeof cleanup == 'function') {
        hasCleanup = true
      }
      return cleanup
    })

    // React <19 will log an error to the console if a callback ref returns a
    // value. We don't use ref cleanups internally so this will only happen if a
    // user's ref callback returns a value, which we only expect if they are
    // using the cleanup functionality added in React 19.
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i]
          if (typeof cleanup == 'function') {
            cleanup()
          } else {
            assignRef(refs[i], null)
          }
        }
      }
    }
  }
}
