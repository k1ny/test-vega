import { Loader2 } from 'lucide-react'

export const GlobalLoader = () => {
  return (
    <div className='h-screen w-screen flex flex-col justify-center items-center gap-6'>
      <div className='flex gap-3 items-center'>
        <div className='size-8 bg-primary text-primary-foreground flex items-center justify-center rounded-md'>
          <img src='plane.png' className='size-6' />
        </div>
        <span className='text-lg font-medium leading-tight'>
          Ньютон-ГИС
        </span>
      </div>
      <Loader2 className='size-6 animate-spin text-primary' />
    </div>
  )
}
