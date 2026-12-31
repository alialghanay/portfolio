"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/lib/content";
import SectionHeading from "@/components/ui/section-heading";

export default function Experience() {
  const t = useTranslations("Experience");
  const { experience } = getContent(useLocale());
  return (
    <section id="experience" className="py-24 sm:py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <ol className="divide-y divide-border border-y border-border">
          {experience.map((item) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-x-14 gap-y-3 py-7 lg:grid-cols-[1fr_2fr]"
            >
              <div className="text-sm text-muted-foreground">
                <p className="text-base font-medium text-foreground">{item.company}</p>
                <p className="mt-1">{item.location}</p>
                {item.period && <p className="mt-1">{item.period}</p>}
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground">{item.role}</h3>
                <ul className="mt-2 space-y-1.5 leading-relaxed text-muted-foreground">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
