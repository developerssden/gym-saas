import { AuthProvider } from "./AuthProvider";
import QueryProvider from "./query-provider";

/**
 * Session and data-fetching providers for the signed-in app and the auth pages.
 * Kept out of the root layout so the public landing and pricing pages don't
 * load next-auth and React Query, or call /api/auth/session, on every visit.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <QueryProvider>{children}</QueryProvider>
        </AuthProvider>
    )
}
