import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Learnify',
  description: 'Your learning notes platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}