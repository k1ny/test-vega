import type { ComponentProps } from "react";

import { useState } from "react";
import { createPortal as createReactPortal } from "react-dom";
import { Slot as RadixSlot } from "@radix-ui/react-slot";

import { useMergeRefs } from "@/shared/hooks/use-merge-refs";
import { createContext } from "@radix-ui/react-context";

interface TeleportContextValue {
  node: HTMLElement | null;
  onChangeNode: (node: HTMLElement | null) => void;
}

const TELEPORT_ROOT_NAME = "TeleportRoot";
const TELEPORT_SLOT_NAME = "TeleportSlot";
const TELEPORT_SOURCE_NAME = "TeleportSource";

export const createTeleport = () => {
  const [TeleportContextProvider, useTeleportContext] =
    createContext<TeleportContextValue>(TELEPORT_ROOT_NAME);

  const TeleportRoot = ({ children }: { children?: React.ReactNode }) => {
    const [node, setNode] = useState<HTMLElement | null>(null);

    return (
      <TeleportContextProvider node={node} onChangeNode={setNode}>
        {children}
      </TeleportContextProvider>
    );
  };

  const TeleportSlot = ({
    asChild,
    ref,
    ...props
  }: ComponentProps<"div"> & { asChild?: boolean }) => {
    const { onChangeNode } = useTeleportContext(TELEPORT_SLOT_NAME);
    const mergedRef = useMergeRefs(ref, onChangeNode);
    const Component = asChild ? RadixSlot : "div";

    return <Component ref={mergedRef} {...props} />;
  };

  const TeleportPortal = ({ children }: { children?: React.ReactNode }) => {
    const { node } = useTeleportContext(TELEPORT_SOURCE_NAME);

    return node && createReactPortal(children, node);
  };

  return {
    Root: TeleportRoot,
    Slot: TeleportSlot,
    Portal: TeleportPortal,
  };
};
