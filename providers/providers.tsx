import { ThemeProvider } from "./theme-provider";

// App-wide providers only. Session and React Query live in AppProviders,
// mounted by the (auth) and (dashboard) layouts.
export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            {children}
        </ThemeProvider>
    )
}
