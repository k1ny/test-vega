import { ThemeProvider, type ThemeProviderProps } from "next-themes"
import { createRoot } from "react-dom/client"
import { Providers, type ProvidersProps } from "./providers"
import { StrictMode } from "react"
import { createRouter, RouterProvider } from "@tanstack/react-router"
import { routeTree } from "./route-tree.gen"
import { GlobalLoader } from "../components/global-loader"

const root = createRoot(document.getElementById('root')!)

const themeConfig: ThemeProviderProps = {
  attribute: 'class',
  defaultTheme: 'system',
  enableSystem: true,
  disableTransitionOnChange: true,
}

const startApplication = async () => {
  root.render(
    <ThemeProvider {...themeConfig}>
      <GlobalLoader />
    </ThemeProvider>,
  )

  const providersProps: ProvidersProps = {
    theme: themeConfig,
  }

  const router = createRouter({
    routeTree,
  })

  root.render(
    <StrictMode>
      <Providers {...providersProps}>
        <RouterProvider  router={router} />
      </Providers>
    </StrictMode>,
  )
}

startApplication()
