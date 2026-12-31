"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/content";
import { Link } from "@/lib/utils/i18n/navigation";
import { cn } from "@/lib/utils/cn";

function Screens({ project }: { project: Project }) {
  const screens = project.screens ?? [];
  const alt = (i: number) => project.screenAlts?.[i] ?? project.title;

  return (
    <div
      className="relative h-80 overflow-hidden rounded-3xl sm:h-[28rem]"
      style={{ backgroundColor: project.color }}
    >
      {project.screenKind === "phone" ? (
        <div className="flex justify-center gap-[6%] px-[8%] pt-10">
          {screens.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={alt(i)}
              width={560}
              height={1160}
              sizes="240px"
              className={cn("h-auto w-[44%] max-w-60 self-start", i % 2 === 1 && "mt-14")}
            />
          ))}
        </div>
      ) : (
        <Image
          src={screens[0]}
          alt={alt(0)}
          width={1201}
          height={680}
          sizes="(min-width: 640px) 820px, 560px"
          // The dashboard is right-to-left, so its menu side stays in view.
          className="absolute top-10 right-6 h-[calc(100%-2.5rem)] w-auto max-w-none rounded-t-xl shadow-xl sm:top-14 sm:right-10 sm:h-[calc(100%-3.5rem)]"
        />
      )}
    </div>
  );
}

export default function CaseStudy({ project, reverse }: { project: Project; reverse?: boolean }) {
  const t = useTranslations("Projects");
  const stores = [
    { name: t("appStore"), href: project.appStoreUrl },
    { name: t("playStore"), href: project.playStoreUrl },
  ];
  const hasLive = Boolean(project.liveUrl) && project.liveUrl !== "#";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      <div className={cn(reverse && "lg:order-last")}>
        <Screens project={project} />
      </div>

      <div>
        <h3 className="font-heading text-2xl font-bold text-balance text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1.5 text-muted-foreground">{project.role}</p>
        <p className="mt-5 text-lg leading-relaxed text-pretty text-foreground">{project.description}</p>

        <ul className="mt-6 divide-y divide-border border-y border-border">
          {project.highlights?.map((highlight) => (
            <li key={highlight} className="py-3 text-foreground">
              {highlight}
            </li>
          ))}
        </ul>

        <p className="mt-5 text-sm text-muted-foreground">
          <span className="sr-only">{t("technologies")}: </span>
          {project.tags.join(" · ")}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.detailsPath && (
            <Button asChild className="h-11 rounded-full px-5">
              <Link href={project.detailsPath} aria-label={t("caseStudyAria", { title: project.title })}>
                {t("caseStudy")}
                <ArrowRight aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </Button>
          )}
          {stores.map(
            ({ name, href }) =>
              href && (
                <Button key={name} asChild className="h-11 rounded-full px-5">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("storeAria", { title: project.title, store: name })}
                  >
                    {name}
                    <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
                  </a>
                </Button>
              )
          )}
          {hasLive && (
            <Button asChild variant="outline" className="h-11 rounded-full px-5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("visitAria", { title: project.title })}
              >
                {t("visitSite")}
                <ArrowUpRight aria-hidden="true" className="rtl:-scale-x-100" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
