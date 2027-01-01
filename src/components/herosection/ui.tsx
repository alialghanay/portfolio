"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import JourneyMap from "./journey-map";
import SocialLinks from "@/components/ui/social-links";
import { Link } from "@/lib/utils/i18n/navigation";

export default function HeroSection() {
  const t = useTranslations("Hero");
  const tCommon = useTranslations("Common");
  return (
    <section id="home" className="bg-background px-6 pt-10 pb-20 sm:pt-16 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.4fr_1fr] lg:min-h-[calc(100dvh-14rem)] lg:gap-20">
        <div>
          <p className="mb-5 text-lg font-medium text-muted-foreground">{tCommon("name")}</p>
          <h1 className="font-heading text-4xl font-bold leading-[1.08] text-balance text-foreground sm:text-5xl lg:text-6xl rtl:leading-[1.3]">
            {t("headline")}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {t("tagline")}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 rounded-full px-7">
              <Link href="#contact">
                <Mail aria-hidden="true" />
                {t("contactMe")}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7">
              <Link href="#about">
                {t("aboutMe")}
                <ArrowDown aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <SocialLinks className="mt-6 -ms-3" />
        </div>

        <figure className="order-first w-full max-w-sm md:order-none md:max-w-none">
          <JourneyMap />
          <figcaption className="mt-4 space-y-1.5 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              {t("location")}
            </p>
            <p className="flex items-center gap-2">
              <span aria-hidden="true" className="mx-1 size-2 shrink-0 rounded-full bg-emerald-500" />
              {t("available")}
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
