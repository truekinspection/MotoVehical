import Link from "next/link";
import { cn } from "@/lib/utils";

export type LegalSection = {
  title: string;
  paragraphs: string[];
};

type LegalPageProps = {
  title: string;
  intro?: string[];
  meta?: string[];
  sections: LegalSection[];
  className?: string;
};

export function LegalPage({
  title,
  intro = [],
  meta = [],
  sections,
  className,
}: LegalPageProps) {
  return (
    <main
      className={cn(
        "bg-background px-5 py-14 md:px-8 md:py-20 xl:px-10",
        className,
      )}
    >
      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-medium text-accent">Legal</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {title}
        </h1>

        {intro.length > 0 ? (
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-muted-foreground md:text-base">
            {intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        ) : null}

        {meta.length > 0 ? (
          <div className="mt-6 rounded-2xl border border-border bg-muted/40 px-5 py-4 text-[15px] text-foreground">
            {meta.map((line) => (
              <p key={line} className="leading-relaxed">
                {line}
              </p>
            ))}
          </div>
        ) : null}

        <div className="mt-10 space-y-8">
          {sections.map((section, index) => (
            <section key={section.title} className="scroll-mt-24">
              <h2 className="text-lg font-bold tracking-tight text-foreground md:text-xl">
                {index + 1}. {section.title}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted-foreground md:text-base">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>
            Questions?{" "}
            <Link
              href="/#contact"
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              Contact MotoVehical
            </Link>
            .
          </p>
          <p>
            <Link
              href="/#home"
              className="font-medium text-foreground underline-offset-4 hover:text-accent hover:underline"
            >
              ← Back to home page
            </Link>
          </p>
        </div>
      </article>
    </main>
  );
}
