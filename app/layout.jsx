import './globals.css';
import ShopProvider from '@/components/ShopProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Snow from '@/components/Snow';
import Overlays from '@/components/Overlays';

export const metadata = {
  title: { default: 'Roberto Bravo', template: '%s | Roberto Bravo' },
  description: 'Tasarım prototipi',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div id="root">
          <ShopProvider>
            <div className="app">
              <Header />
              <main>{children}</main>
              <Footer />
              <Overlays />
              <Snow />
            </div>
          </ShopProvider>
        </div>
      </body>
    </html>
  );
}
