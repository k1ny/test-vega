import { Separator } from "@/shared/ui/separator"
import { SidebarTrigger } from "@/shared/ui/sidebar"
import { cn } from "@/shared/utils/cn"

export const PageLayout = ({
  header,
  children,
  classNames,
}: {
  header?: React.ReactNode
  children?: React.ReactNode
  classNames?: Partial<Record<'header' | 'main', string>>
}) => (
  <>
    <header
      className={cn(
        'flex shrink-0 items-center gap-2 transition-[width,height] ease-linear h-12 sticky top-0 bg-background border-b z-50',
        classNames?.header,
      )}
    >
      <div className='flex items-center gap-2 px-4 w-full'>
        <SidebarTrigger className='-ml-1' />
        <Separator
          className='mr-2 data-[orientation=vertical]:h-4'
          orientation='vertical'
        />
        {header}
      </div>
    </header>
    <main
      className={cn(
        'flex flex-1 flex-col gap-4 p-4 @container/main',
        classNames?.main,
      )}
    >
      {children}
    </main>
  </>
)
