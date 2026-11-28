import OncologyReference from "@/components/OncologyReference";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Gauge,
  Search,
  Code2,
  ShieldCheck,
  Plug,
  Sparkles,
  CheckCircle2,
  ArrowDown,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Locale, getLocalizedPath, buildAlternates } from "@/lib/i18n";
import { getTranslations } from "@/lib/translations";

export const revalidate = 3600;

type Props = {
  params: Promise<{ locale: string }>;
};

const lookIcons = [
  Gauge,
  Code2,
  Plug,
  Search,
  ShieldCheck,
  Sparkles,
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  const title = isEs
    ? "Auditoría técnica WordPress, headless y Shopify | Pekebyte"
    : "Technical Audit for WordPress, Headless & Shopify | Pekebyte";
  const description = isEs
    ? "Auditoría técnica de precio fijo para plataformas WordPress, headless y Shopify: rendimiento, arquitectura, SEO técnico y hoja de ruta priorizada en cinco días laborables."
    : "Fixed-price technical audit for WordPress, headless and Shopify platforms: performance, architecture, technical SEO and a prioritized roadmap, delivered in five business days.";
  const keywords = isEs
    ? "auditoría técnica, auditoría headless, auditoría Shopify, auditoría WordPress, Core Web Vitals, SEO técnico, rendimiento web"
    : "technical audit, headless audit, Shopify audit, WordPress audit, Core Web Vitals, technical SEO, site performance";

  return {
    title,
    description,
    keywords,
    alternates: buildAlternates("/audit", locale as Locale),
    openGraph: {
      title,
      description,
      // Placeholder: reuses the About image until you add /metadata/audit.jpg
      images: [
        { url: "/metadata/audit.jpeg", width: 1200, height: 630, alt: title },
      ],
    },
  };
}

const AuditPage = async ({ params }: Props) => {
  const { locale: rawLocale } = await params;
  const locale = (rawLocale === 'es' ? 'es' : 'en') as Locale;
  const t = getTranslations(locale);
  const contactHref = getLocalizedPath("/contact", locale);

  return (
    <div className="min-h-dvh pt-28 pb-20 md:pt-36">
      <div className="site-shell">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight font-bold mb-6 design-reveal">
            {t.audit.h1}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-4 leading-relaxed">
            {t.audit.sub}
          </p>
          <p className="text-base text-muted-foreground leading-relaxed mb-8">
            {t.audit.intro}
          </p>

          <a href="#audit-price" className="mb-16 inline-flex min-h-11 items-center gap-3 font-semibold text-primary underline underline-offset-4">
            {t.audit.price} <span className="text-sm font-normal">{t.audit.priceTitle}</span><ArrowDown className="size-4" aria-hidden="true" />
          </a>

          <section className="mb-16" aria-labelledby="audit-looks">
            <h2 id="audit-looks" className="text-3xl font-bold mb-6">
              {t.audit.lookTitle}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.audit.looks.map((item, index) => {
                const Icon = lookIcons[index % lookIcons.length];
                return (
                  <Card
                    key={item.title}
                    className="p-6 shadow-none bg-background"
                  >
                    <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </Card>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed">{t.audit.scopeNote}</p>
          </section>

          <div className="grid gap-6 md:grid-cols-2 mb-16">
            <Card className="p-6 shadow-none">
              <h2 className="text-2xl font-bold mb-4">{t.audit.getsTitle}</h2>
              <ul className="space-y-3 text-muted-foreground">
                {t.audit.gets.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6 shadow-none">
              <h2 className="text-2xl font-bold mb-4">{t.audit.howTitle}</h2>
              <ol className="space-y-3 text-muted-foreground">
                {t.audit.steps.map((item, index) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="case-step-marker" aria-hidden="true">{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          <Card id="audit-price" className="p-6 sm:p-8 shadow-none bg-muted/60 scroll-mt-24">
            <h2 className="text-2xl font-bold mb-2">{t.audit.priceTitle}</h2>
            <p className="text-5xl font-semibold tracking-tight mb-4">{t.audit.price}</p>
            <p className="text-muted-foreground">{t.audit.priceNote}</p>
            <p className="text-muted-foreground mb-6">{t.audit.creditNote}</p>
            <Button asChild size="lg" className="gap-2">
              <Link href={contactHref}>
                <Sparkles className="h-5 w-5" aria-hidden="true" /> {t.audit.ctaLabel}
              </Link>
            </Button>
          </Card>

          <div className="mt-8">
            <OncologyReference locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditPage;
