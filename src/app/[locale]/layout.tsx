import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import '../globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/main-sidebar';
import { Chatbot } from '@/components/chatbot';
import { ThemeProvider } from '@/components/theme-provider';

export const metadata: Metadata = {
  title: 'Kisan - Your Farming Companion',
  description: 'AI-powered tools and resources for modern farmers.',
};

export default async function RootLayout({
  children,
  params: {locale}
}: Readonly<{
  children: React.ReactNode;
  params: {locale: string};
}>) {
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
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
                    <SidebarTrigger />
                    <h1 className="text-xl font-semibold text-foreground">Kisan</h1>
                  </header>
                  <SidebarInset className="p-4 pt-0 md:p-8 md:pt-8">
                    {children}
                  </SidebarInset>
                </div>
              </div>
              <Toaster />
              <Chatbot />
            </SidebarProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
