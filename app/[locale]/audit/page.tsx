import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Gauge,
  Search,
  Code2,
  ShieldCheck,
  Accessibility,
  Sparkles,
  CheckCircle2,
  FileText,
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
  Search,
  Code2,
  ShieldCheck,
  Accessibility,
  Sparkles,
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === 'es';

  const title = isEs
    ? "Auditoría técnica para sitios Shopify y WordPress | Pedro Molina"
    : "Technical Audit for Shopify & WordPress Sites | Pedro Molina";
  const description = isEs
    ? "Auditoría técnica de precio fijo para sitios Shopify y WordPress: rendimiento, SEO técnico, revisión de código y hoja de ruta priorizada en cinco días laborables."
    : "Fixed-price technical audit for Shopify and WordPress sites: performance, technical SEO, code review and a prioritized roadmap, delivered in five business days.";
  const keywords = isEs
    ? "auditoría técnica, auditoría Shopify, auditoría WordPress, Core Web Vitals, SEO técnico, rendimiento web"
    : "technical audit, Shopify audit, WordPress audit, Core Web Vitals, technical SEO, site performance";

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
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            {t.audit.h1}
          </h1>
          <p className="text-xl text-muted-foreground mb-4 animate-fade-in-up">
            {t.audit.sub}
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12 animate-fade-in-up">
            {t.audit.intro}
          </p>

          <section className="mb-12 animate-fade-in-up" aria-labelledby="audit-looks">
            <h2 id="audit-looks" className="text-3xl font-bold mb-6">
              {t.audit.lookTitle}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.audit.looks.map((item, index) => {
                const Icon = lookIcons[index % lookIcons.length];
                return (
                  <Card
                    key={item.title}
                    className="p-6 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </Card>
                );
              })}
            </div>
          </section>

          <div className="grid gap-6 md:grid-cols-2 mb-12 animate-fade-in-up">
            <Card className="p-6">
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

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">{t.audit.howTitle}</h2>
              <ol className="space-y-3 text-muted-foreground">
                {t.audit.steps.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ol>
            </Card>
          </div>

          <Card className="p-8 bg-[var(--gradient-card)] animate-fade-in-up">
            <h2 className="text-2xl font-bold mb-2">{t.audit.priceTitle}</h2>
            <p className="text-4xl font-bold mb-3">{t.audit.price}</p>
            <p className="text-muted-foreground">{t.audit.priceNote}</p>
            <p className="text-muted-foreground mb-6">{t.audit.creditNote}</p>
            <Link href={contactHref}>
              <Button size="lg" className="gap-2 cursor-pointer">
                <Sparkles className="h-5 w-5" /> {t.audit.ctaLabel}
              </Button>
            </Link>
          </Card>

          <p className="mt-8 text-muted-foreground animate-fade-in-up">
            {t.audit.proof}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuditPage;
