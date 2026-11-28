import type { Metadata } from "next";
import "prismjs/themes/prism-tomorrow.css";
import { Poppins, Fira_Code } from 'next/font/google';
import "../globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/Navigation";
import Analytics from "@/components/Analytics";
import CookieConsent from "@/components/CookieConsent";
import { locales, SITE_URL } from '@/lib/i18n'
import { getTranslations } from '@/lib/translations';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-poppins',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira',
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  return {
    metadataBase: new URL(SITE_URL),
    title: isEs ? "Pekebyte | Desarrollo sénior WordPress y React" : "Pekebyte | Senior WordPress & React Engineering",
    description: isEs
      ? "Desarrollo, mantenimiento y liderazgo técnico de plataformas WordPress y React."
      : "WordPress and React engineering, ongoing platform development and technical leadership.",
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  const lang = locale === 'es' ? 'es' : 'en';

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window['dataLayer'] = window['dataLayer'] || [];
              function gtag(){window['dataLayer'].push(arguments);}
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied',
                wait_for_update: 500,
              });
            `,
          }}
        />
      </head>
      <body className={`${poppins.variable} ${firaCode.variable}`}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <a href="#main-content" className="skip-link">{getTranslations(lang).nav.skipToContent}</a>
          <Navigation locale={lang} />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Analytics />
          <CookieConsent locale={lang} />
        </TooltipProvider>
      </body>
    </html>
  );
}