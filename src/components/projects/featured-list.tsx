"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/ui/section-heading";
import CaseStudy from "./case-study";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/lib/content";
import { Link } from "@/lib/utils/i18n/navigation";

export default function FeaturedProjects() {
  const t = useTranslations("Projects");
  const { projects } = getContent(useLocale());
  // The home page is about Ali, so only the case studies appear here.
  const cases = projects.filter((p) => p.featured && p.screens);

  return (
    <section id="projects" className="py-24 sm:py-32 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div className="space-y-20 sm:space-y-28">
          {cases.map((project, i) => (
            <CaseStudy key={project.id} project={project} reverse={i % 2 === 1} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <Button asChild size="lg" variant="outline" className="group h-12 rounded-full px-6">
            <Link href="/projects">
              {t("seeAll", { count: projects.length })}
              <ArrowRight
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
              />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
