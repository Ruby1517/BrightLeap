import './globals.css';
import { ReactNode } from 'react';
import SessionProviderWrapper from './SessionProviderWrapper'; 



export const metadata = {
  title: 'BrightLeap',
  description: 'Learning platform',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>
          <header style={{ padding: '10px', background: '#f0f0f0', display: 'flex', justifyContent: 'flex-end' }}>
            
          </header>

          <main>{children}</main>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
