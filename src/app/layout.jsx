import './globals.css';
import { siteConfig } from '@/config/site';
import JsonLd from '@/components/seo/JsonLd';

export const metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
