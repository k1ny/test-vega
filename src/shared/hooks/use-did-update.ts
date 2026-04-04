import type { DependencyList, EffectCallback } from 'react'

import { useRef } from 'react'
import { useIsomorphicLayoutEffect } from './use-isomorfic-layout-effect'

export const useDidUpdate = (
  effect: EffectCallback,
  deps?: DependencyList,
) => {
  const mounted = useRef(false)

  useIsomorphicLayoutEffect(
    () => () => {
      mounted.current = false
    },
    [],
  )

  useIsomorphicLayoutEffect(() => {
    if (mounted.current) {
      return effect()
    }

    mounted.current = true
    return undefined
  }, deps)
}
