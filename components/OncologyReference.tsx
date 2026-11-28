import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { Locale, getLocalizedPath } from "@/lib/i18n";
import { getTranslations } from "@/lib/translations";

export default function OncologyReference({ locale, projectPath }: { locale: Locale; projectPath?: string }) {
  const t = getTranslations(locale);

  return (
    <Card className="case-reference border-t-[3px] bg-muted/60 shadow-none">
      <p className="section-label">{t.oncology.eyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{t.oncology.title}</h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{t.oncology.description}</p>
      <ol className="case-steps" aria-label={t.oncology.processLabel}>
        {t.oncology.steps.map((step, index) => (
          <li key={step}>
            <span className="case-step-marker" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <Button asChild variant="link" className="mt-6 h-auto justify-start self-start p-0">
        <Link href={getLocalizedPath(projectPath || "/portfolio", locale)}>
          {projectPath ? t.oncology.projectCta : t.oncology.portfolioCta}<ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>
    </Card>
  );
}
