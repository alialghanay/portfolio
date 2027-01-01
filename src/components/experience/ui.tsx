"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { getContent } from "@/lib/content";
import SectionHeading from "@/components/ui/section-heading";

/** A winding dotted line that fills whatever height it is given. */
function Route({ id, className }: { id: string; className: string }) {
  return (
    <svg aria-hidden="true" className={`absolute inset-0 size-full ${className}`}>
      <pattern id={id} width="40" height="240" patternUnits="userSpaceOnUse">
        <path
          d="M20 0C34 40 34 80 20 120S6 200 20 240"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="0.1 10"
        />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export default function Experience() {
  const t = useTranslations("Experience");
  const { experience } = getContent(useLocale());
  const listRef = useRef<HTMLDivElement>(null);
  // The travelled part of the route follows the reader down the page.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });
  const travelled = useTransform(scrollYProgress, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);
  return (
    <section id="experience" className="py-24 sm:py-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div ref={listRef} className="relative">
          <div aria-hidden="true" className="absolute inset-y-3 start-0 w-10">
            <Route id="route-ahead" className="text-border" />
            <motion.div style={{ clipPath: travelled }} className="absolute inset-0">
              <Route id="route-travelled" className="text-route" />
            </motion.div>
          </div>
          <ol>
            {experience.map((item) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid gap-x-14 gap-y-3 pb-14 ps-16 last:pb-0 sm:ps-20 lg:grid-cols-[1fr_2fr]"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 14 }}
                  className="absolute start-1.5 top-0 grid size-7 place-items-center rounded-full border-2 border-route bg-background"
                >
                  <span className="size-2.5 rounded-full bg-route" />
                </motion.span>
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
      </div>
    </section>
  );
}
