import './globals.css';
import '@coinbase/onchainkit/styles.css';
import type { Metadata, Viewport } from 'next';
import { Providers } from './providers';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const URL = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000';
  return {
    title: 'Aave Maestro - Master Your Aave Experience On-Chain',
    description: 'A streamlined, multi-tenant interface for managing Aave v3 assets and showcasing DeFi performance on Base.',
    other: {
      'fc:frame': JSON.stringify({
        version: 'next',
        imageUrl: `${URL}/og-image.png`,
        button: {
          title: 'Launch Aave Maestro',
          action: {
            type: 'launch_frame',
            name: 'Aave Maestro',
            url: URL,
            splashImageUrl: `${URL}/splash.png`,
            splashBackgroundColor: '#1a1b23',
          },
        },
      }),
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
