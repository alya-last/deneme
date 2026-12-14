import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/jost/600.css';
import '@fontsource/eb-garamond/400.css';
import Translate from '@/components/Translate';
import '@fontsource/libre-franklin/400.css';
import '@fontsource/libre-franklin/500.css';
import '@fontsource/libre-franklin/600.css';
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
        <Translate />
            </div>
          </ShopProvider>
        </div>
      </body>
    </html>
  );
}
