import { ThemeProvider } from "@/components/providers/theme-provider";
import { AuthProvider } from "@/contexts/AuthContext";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Expense Tracker - Smart Money Management",
    template: "%s | Expense Tracker",
  },
  description: "Track your expenses, manage budgets, and take control of your finances with our modern expense tracking app. Simple, intuitive, and powerful financial management for everyone.",
  keywords: ["expense tracker", "budget management", "personal finance", "money management", "financial planning", "budget tracker"],
  authors: [{ name: "Expense Tracker Team" }],
  creator: "Expense Tracker",
  metadataBase: new URL("http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Expense Tracker",
    title: "Expense Tracker - Smart Money Management",
    description: "Track your expenses, manage budgets, and take control of your finances.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Expense Tracker - Smart Money Management",
    description: "Track your expenses, manage budgets, and take control of your finances.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} light`} suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

