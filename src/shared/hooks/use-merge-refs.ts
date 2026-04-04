import { useCallback } from 'react'
import { mergeRefs, type PossibleRef } from '../utils/merge-refs'


export const useMergeRefs = <T>(...refs: PossibleRef<T>[]) => {
  return useCallback(mergeRefs(...refs), refs)
}
