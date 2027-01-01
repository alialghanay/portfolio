import { useTranslations } from "next-intl";
import { Link } from "@/lib/utils/i18n/navigation";
import { cn } from "@/lib/utils/cn";

// Top-level volumes that have a cover. Colours are fixed: a book keeps its
// binding in both themes.
const COVERS = { bachelor: "bg-[#1b4965]", mssd: "bg-[#6a2634]" } as const;
export type BookSlug = keyof typeof COVERS;
export const isBook = (slug: string): slug is BookSlug => slug in COVERS;

/** A notebook whose cover opens on hover and focus, hinged on the reading side. */
export default function Book({ slug, as: Title = "h3" }: { slug: BookSlug; as?: "h2" | "h3" }) {
  const t = useTranslations("Notes.books");
  return (
    <Link
      href={`/notes/${slug}`}
      className="group relative block aspect-[3/4] rounded-md outline-none perspective-[1200px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <div className="absolute inset-y-1 start-0 end-0 flex items-center rounded-e-md bg-[#f4ead5] ps-[30%] pe-[8%] text-[#22303f] shadow-[inset_0_0_0_1px_#d8c8a5]">
        <p className="font-heading text-sm leading-relaxed text-balance italic sm:text-base rtl:not-italic">{t(`${slug}.inside`)}</p>
      </div>
      <div
        className={cn(
          "pointer-events-none absolute inset-0 flex origin-left flex-col justify-between rounded-e-md p-[9%] ps-[16%] text-[#f4e6c6] shadow-lg transition-transform duration-700 ease-out rtl:origin-right",
          "group-hover:[transform:rotateY(-72deg)] group-focus-visible:[transform:rotateY(-72deg)] rtl:group-hover:[transform:rotateY(72deg)] rtl:group-focus-visible:[transform:rotateY(72deg)]",
          COVERS[slug]
        )}
      >
        <span aria-hidden="true" className="absolute inset-y-0 start-0 w-[8%] bg-black/20" />
        <span aria-hidden="true" className="absolute inset-[4%] start-[11%] rounded-sm border border-[#d9b871]/60" />
        <Title className="font-heading text-lg leading-tight font-bold text-balance sm:text-2xl rtl:leading-snug">{t(`${slug}.title`)}</Title>
        <p className="text-xs sm:text-sm">{t(`${slug}.degree`)}</p>
      </div>
    </Link>
  );
}
