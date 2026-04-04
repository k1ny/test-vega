import type { ThemeProviderProps } from 'next-themes'
import type { PropsWithChildren } from 'react'
import { ThemeProvider } from 'next-themes'

type OmitChildren<T> = Omit<T, 'children'>

export interface ProvidersProps {
  theme: OmitChildren<ThemeProviderProps>
}

export const Providers = ({
  children,
  theme,
}: PropsWithChildren<ProvidersProps>) => (
    <ThemeProvider {...theme}>
        {children}
    </ThemeProvider>
)
