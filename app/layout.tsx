import type React from "react"
import "@fontsource-variable/dm-sans"
import "@fontsource-variable/newsreader"
import "@fontsource/la-belle-aurore/latin.css"
import "@/app/globals.css"
import "@/app/intro.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ResumeModalProvider } from "@/components/resume-modal-provider"
import { MotionPreferences } from "@/components/motion-preferences"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

const siteUrl = "https://akshat-sahu.vercel.app"

const description =
  "AI engineer at Intapp building Desks, shared workspaces where private equity firms and law firms delegate research and reporting to autonomous AI coworkers. Previously founding AI engineer at FuturePath AI."

export const metadata: Metadata = {
  title: "Akshat Sahu | AI Engineer at Intapp",
  description,
  keywords: [
    "Akshat Sahu",
    "Software Engineer",
    "AI Engineer",
    "Intapp",
    "FuturePath AI",
    "AI Agents",
    "RAG",
    "Model Context Protocol",
    "Durable execution",
    "Hybrid retrieval",
    "Agent evaluation",
    "Temporal",
    "LangGraph",
    "Redis Streams",
    "Long-term agent memory",
    "Multi-agent orchestration",
    "Entity resolution",
    "pgvector",
  ],
  authors: [{ name: "Akshat Sahu" }],
  creator: "Akshat Sahu",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Akshat Sahu | AI Engineer at Intapp",
    description,
    siteName: "Akshat Sahu",
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshat Sahu | AI Engineer at Intapp",
    description,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <MotionPreferences>
            <ResumeModalProvider>
              {children}
              <Analytics />
              <SpeedInsights />
            </ResumeModalProvider>
          </MotionPreferences>
        </ThemeProvider>
      </body>
    </html>
  )
}
