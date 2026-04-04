import { useEffect, useInsertionEffect } from 'react'

export const useIsomorphicInsertionEffect =
  typeof window !== 'undefined' ? useInsertionEffect : useEffect
