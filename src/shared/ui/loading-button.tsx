import { Loader2Icon } from 'lucide-react'

import { Button } from './button'
import { getTransitionClasses, useTransition } from '../hooks/use-transition'
import { cn } from '../utils/cn'

const loaderTransition = {
  in: 'translate-y-0 opacity-100',
  out: 'translate-y-[-100%] opacity-0',
}

export const LoadingButton = ({
  loading = false,
  disabled,
  children,
  className,
  ...others
}: React.ComponentProps<typeof Button> & { loading?: boolean }) => {
  const isDisabled = loading || disabled
  const { transitionStatus } = useTransition({
    duration: 300,
    exitDuration: 300,
    mounted: loading,
  })

  return (
    <Button
      className={cn(className, 'py-0 group overflow-hidden relative')}
      disabled={isDisabled}
      {...others}
    >
      {transitionStatus === 'exited' ? null : (
        <div
          className={cn(
            'transition-all absolute inline-flex items-center mx-auto h-full',
            getTransitionClasses({
              transition: loaderTransition,
              state: transitionStatus,
            }),
          )}
        >
          <Loader2Icon className='animate-spin size-4 ' />
        </div>
      )}

      <div
        className={cn(
          'inline-flex justify-center items-center transition-transform h-full gap-2',
          loading && 'translate-y-[100%]',
        )}
      >
        {children}
      </div>
    </Button>
  )
}
