import { readFileSync } from "node:fs"
import { Suspense } from "react"
import type { Metadata } from "next"
import { AppMenu, UserMenu } from "@NamelessLiberty/eleuthia-lib/react"
import { AppProviders } from "../components/app-providers"
import { AppSidebar, AppSidebarProvider, LanguageProvider, SidebarInset, ThemeProvider } from "@NamelessLiberty/hephaestus"
import { sidebarConfig } from "../config/sidebar"
import "./globals.css"

const appConfig = JSON.parse(readFileSync("../spica.json", "utf-8")) as {
  next: { port: number }
}

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Spica",
    template: "Spica | %s",
  },
  description: "Self hosted messaging client built on top of [matrix]",
  applicationName: "Spica",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Spica",
    description: "Self hosted messaging client built on top of [matrix]",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Spica" }],
  },
  twitter: {
    card: "summary",
    title: "Spica",
    description: "Self hosted messaging client built on top of [matrix]",
    images: ["/logo.png"],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="amoled" suppressHydrationWarning className="h-full font-sans antialiased">
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <LanguageProvider>
            <AppProviders isDev={Bun.env.BUN_ENV === "development"}>
              <AppSidebarProvider initialConfig={sidebarConfig}>
                <Suspense>
                  <AppSidebar
                    header={<AppMenu currentAppId="spica" />}
                    footer={<UserMenu />}
                    hiddenRoutes={["/login", "/register", "/oauth"]}
                  />
                </Suspense>
                <SidebarInset>{children}</SidebarInset>
              </AppSidebarProvider>
            </AppProviders>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
