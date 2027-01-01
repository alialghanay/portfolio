"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Book from "./book";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/utils/i18n/navigation";
import { useTranslations } from "next-intl";

export default function NotesTeaser() {
  const t = useTranslations("Notes");
  return (
    <section id="notes" className="pb-24 sm:pb-32 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 className="font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
                {t("teaserTitle")}
              </h2>
              <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">{t("teaserBody")}</p>
              <Button asChild size="lg" className="group mt-8 h-12 rounded-full px-6">
                <Link href="/notes">
                  {t("browse")}
                  <ArrowRight
                    className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>
            <div className="grid max-w-lg grid-cols-2 gap-6 sm:gap-10">
              <Book slug="bachelor" />
              <Book slug="mssd" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
