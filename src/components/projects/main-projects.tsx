import React from "react";
import { useTranslations } from "next-intl";
import type { Project } from "@/lib/content";
import CaseStudy from "./case-study";

/** Projects with screenshots as case studies, then the rest as a compact list. */
export default function MainProjects({ projects }: { projects: Project[] }) {
  const t = useTranslations("Projects");
  const cases = projects.filter((p) => p.screens);
  const others = projects.filter((p) => !p.screens);

  return (
    <>
      <div className="space-y-20 sm:space-y-28">
        {cases.map((project, i) => (
          <CaseStudy key={project.id} project={project} reverse={i % 2 === 1} />
        ))}
      </div>

      <h3 className="mt-20 mb-2 font-heading text-xl font-semibold text-foreground sm:mt-28">
        {t("moreWork")}
      </h3>
      <ul className="divide-y divide-border border-b border-border">
        {others.map((project) => (
          <li key={project.id} className="grid gap-x-14 gap-y-2 py-6 lg:grid-cols-[1fr_2fr]">
            <div>
              <h4 className="font-heading text-lg font-semibold text-foreground">{project.title}</h4>
              <p className="text-sm text-muted-foreground">{project.role}</p>
            </div>
            <div>
              <p className="leading-relaxed text-pretty text-foreground">{project.description}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                <span className="sr-only">{t("technologies")}: </span>
                {project.tags.join(" · ")}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
