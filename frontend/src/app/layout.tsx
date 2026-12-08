import './globals.css';
import { Metadata } from 'next';
import { ChatProvider } from '@/context/chat';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Grammar Gamma',
  description: 'A conversational grammar learning prototype',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-950">
      <body className="h-full flex flex-col antialiased">
        <ChatProvider>
          {children}
          <Toaster />
        </ChatProvider>
      </body>
    </html>
  );
}
