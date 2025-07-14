import type { Metadata } from 'next';
import { Sprout } from 'lucide-react';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { Chatbot } from '@/components/chatbot';
import { ThemeProvider } from '@/components/theme-provider';
import { BottomNavBar } from '@/components/bottom-nav-bar';

export const metadata: Metadata = {
  title: 'Kisan - Your Farming Companion',
  description: 'AI-powered tools and resources for modern farmers.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider>
            <div className="flex min-h-screen w-full bg-background">
              <MainSidebar />
              <div className="flex flex-col flex-1">
                <header className="sticky top-0 z-10 flex h-[57px] items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
                  {/* The mobile header is now simplified as nav is in the bottom bar */}
                  <div className="p-1.5 bg-primary rounded-md">
                    <Sprout className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h1 className="text-xl font-semibold text-foreground">Kisan</h1>
                </header>
                <main className="p-4 md:p-8 pb-20 md:pb-8">
                  {children}
                </main>
              </div>
            </div>
            <Toaster />
            <Chatbot />
            <BottomNavBar />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
