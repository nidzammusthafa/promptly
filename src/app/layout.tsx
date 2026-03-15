import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "Promptly | Social Media for Prompt Engineers",
  description: "Share, discover, and organize AI prompts for Midjourney, ChatGPT, and more.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Mock user for initial layout development
  const mockUser = null;

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased selection:bg-primary/20 selection:text-primary",
          inter.variable,
          outfit.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar user={mockUser} />
            <main className="flex-1">{children}</main>
            
            {/* Subtle Background Elements for Premium Feel */}
            <div className="fixed inset-0 -z-10 h-full w-full pointer-events-none overflow-hidden">
              <div className="absolute top-0 right-[-10%] left-[-10%] h-[500px] w-full rounded-[100%] bg-primary/5 blur-[120px]" />
              <div className="absolute bottom-0 left-[-10%] right-[-10%] h-[300px] w-full rounded-[100%] bg-secondary/5 blur-[120px]" />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
