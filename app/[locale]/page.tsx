import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowRight, MessageSquare } from "lucide-react";
import Image from "next/image";
import type { Metadata } from "next";
import { Locale, getLocalizedPath, buildAlternates } from "@/lib/i18n";
import { getTranslations } from "@/lib/translations";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  const title = isEs ? "Pekebyte | Desarrollo sénior WordPress y React" : "Pekebyte | Senior WordPress & React Engineering";
  const description = isEs
    ? "Desarrollo, mantenimiento y liderazgo técnico de plataformas WordPress, headless y React. Más de 10 años de experiencia con clientes internacionales."
    : "Senior WordPress, headless and React engineering, ongoing platform development and hands-on technical leadership. Over 10 years working with international clients.";
  const keywords = isEs
    ? "desarrollador WordPress, React, WordPress headless, mantenimiento web, liderazgo técnico"
    : "WordPress developer, React, headless WordPress, platform maintenance, fractional tech lead";
  const ogImageUrl = "/metadata/home.jpg";

  return {
    title,
    description,
    keywords,
    alternates: buildAlternates("/", locale as Locale),
    openGraph: {
      title,
      description,
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: "Home page" }],
    },
  };
}

const Home = async ({ params }: Props) => {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'es' ? 'es' : 'en') as Locale;
  const t = getTranslations(locale);

  return (
    <div className="min-h-dvh">
      <section className="home-hero">
        <div className="site-shell">
          <div className="mx-auto max-w-4xl text-center design-reveal">
            <Image src="/pekebytelogo.svg" alt="Pekebyte" width={400} height={170} priority className="mx-auto mb-8 h-auto w-44 sm:w-52" />
            <h1 className="home-title">{t.home.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-semibold leading-relaxed sm:text-xl">{t.home.subtitle}</p>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{t.home.description}</p>
            <div className="mx-auto mt-8 flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
              <Button asChild size="lg" className="gap-2 px-5">
                <Link href={getLocalizedPath("/contact", locale)}>
                  <MessageSquare aria-hidden="true" />{t.home.letsTalk}
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="gap-2">
                <Link href={getLocalizedPath("/portfolio", locale)}>
                  {t.home.viewPortfolio}<ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="scroll-mt-24 border-t border-border">
        <div className="site-shell grid gap-10 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div>
            <p className="section-label">{t.nav.services}</p>
            <h2 id="services-title" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{t.services.title}</h2>
            <Button asChild variant="link" className="mt-6 h-auto p-0 text-base">
              <Link href={getLocalizedPath("/contact", locale)}>{t.services.contactCta}<ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
          <div className="min-w-0">
            {t.services.items.map((service, index) => (
              <article key={service.title} className="service-row">
                <span className="service-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold leading-snug sm:text-2xl">
                    <Link href={getLocalizedPath("/contact", locale)} className="service-link">{service.title}<ArrowUpRight className="size-5 shrink-0" aria-hidden="true" /></Link>
                  </h3>
                  <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell pb-20 lg:pb-28" aria-labelledby="home-audit-title">
        <div className="audit-entry">
          <div className="min-w-0">
            <p className="section-label">{t.nav.audit}</p>
            <h2 id="home-audit-title" className="mt-4 max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">{t.audit.sub}</h2>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-5">
            <p className="text-4xl font-semibold tracking-tight">{t.audit.price}</p>
            <Button asChild variant="outline" className="h-11 gap-2">
              <Link href={getLocalizedPath("/audit", locale)}>{t.services.auditCta}<ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;