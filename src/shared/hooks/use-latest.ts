import { useRef } from "react";
import { useIsomorphicInsertionEffect } from "./use-isomorfic-insertion-effect";

export const useLatest = <T>(value: T) => {
  const valueRef = useRef(value);

  useIsomorphicInsertionEffect(() => {
    valueRef.current = value;
  }, [value]);

  return valueRef;
};
