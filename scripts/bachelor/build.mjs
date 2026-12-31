/**
 * Writes the bachelor's section into content/ and adds it to the manifest that
 * drives the notes sidebar. Part of `pnpm notes:build`; runs after the Notion
 * migration (which rewrites the manifest) and before the HTML build.
 *
 * Each page is written twice: `page.md` (English) and `page.ar.md` (Arabic).
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { courses } from "./courses.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.join(HERE, "../../content");
const MANIFEST = path.join(CONTENT, "migration-manifest.json");
const ROOT = "bachelor";

const text = {
  en: {
    root: "Bachelor's Degree",
    intro: "Courses from my Bachelor's degree in Information Technology, majoring in Software Engineering, at the University of Tripoli. They are listed by semester, in the order I studied them.",
    semester: (n) => `Semester ${n}`,
    code: "Code", course: "Course", units: "Units", pre: "Prerequisites", none: "None",
    topics: "Topics", notes: "My notes",
  },
  ar: {
    root: "البكالوريوس",
    intro: "مقررات دراستي لبكالوريوس تقنية المعلومات، قسم هندسة البرمجيات، بجامعة طرابلس. المقررات مرتبة حسب الفصول بالترتيب الذي درستها به.",
    semester: (n) => `الفصل ${n}`,
    code: "الرمز", course: "المقرر", units: "الوحدات", pre: "المتطلبات السابقة", none: "لا يوجد",
    topics: "المواضيع", notes: "ملاحظاتي",
  },
};

const groups = [1, 2, 3, 4, 5, 6, 7, 8];
const groupSlug = (group) => `semester-${group}`;
const groupTitle = (group, lang) => text[lang].semester(group);
const coursePath = (course) => `${ROOT}/${groupSlug(course.group)}/${course.code.toLowerCase()}`;
const byCode = new Map(courses.filter((course) => course.code).map((course) => [course.code, course]));

const link = (course, label) => (course.page === false ? label : `[${label}](/${coursePath(course)})`);

const table = (list, lang) => {
  const t = text[lang];
  return [
    `| ${t.code} | ${t.course} | ${t.units} |`,
    "| --- | --- | --- |",
    ...list.map((course) => `| ${course.code || "–"} | ${link(course, course[lang].title)} | ${course.units} |`),
  ].join("\n");
};

const entries = [];
let order = 0;

function page(rel, titles, body) {
  order += 1;
  for (const lang of ["en", "ar"]) {
    const file = path.join(CONTENT, `${rel}${lang === "en" ? "" : `.${lang}`}.md`);
    mkdirSync(path.dirname(file), { recursive: true });
    const front = `---\ntitle: ${JSON.stringify(titles[lang])}\nslug: ${path.basename(rel)}\norder: ${order}\n---\n\n`;
    writeFileSync(file, `${front}${body(lang).join("\n\n")}\n`);
  }
  entries.push({
    sourcePath: "scripts/bachelor/courses.mjs",
    outputPath: `${rel}.md`,
    title: titles.en,
    titles,
    slug: path.basename(rel),
    order,
  });
}

function ownNotes(code, lang) {
  const names = lang === "ar" ? [`${code}.ar.md`, `${code}.md`] : [`${code}.md`];
  const file = names.map((name) => path.join(HERE, "notes", name)).find(existsSync);
  return file ? [`## ${text[lang].notes}`, readFileSync(file, "utf8").trim()] : [];
}

if (!existsSync(MANIFEST)) {
  console.error("content/migration-manifest.json is missing. Run the Notion migration first (pnpm notes:build).");
  process.exit(1);
}
rmSync(path.join(CONTENT, ROOT), { recursive: true, force: true });
// The HTML build only adds files, so clear old pages or moved courses stay online.
rmSync(path.join(CONTENT, "../notes", ROOT), { recursive: true, force: true });
rmSync(path.join(CONTENT, "../notes/assets", ROOT), { recursive: true, force: true });

const both = (make) => ({ en: make("en"), ar: make("ar") });

page(ROOT, both((lang) => text[lang].root), (lang) => [
  text[lang].intro,
  ...groups.flatMap((group) => [
    `## ${groupTitle(group, lang)}`,
    table(courses.filter((course) => course.group === group), lang),
  ]),
]);

for (const group of groups) {
  const list = courses.filter((course) => course.group === group);
  page(`${ROOT}/${groupSlug(group)}`, both((lang) => groupTitle(group, lang)), (lang) => [table(list, lang)]);

  for (const course of list) {
    if (course.page === false) continue;
    const images = path.join(HERE, "pages", course.code);
    if (course.body && existsSync(images)) cpSync(images, path.join(CONTENT, coursePath(course)), { recursive: true });
    page(coursePath(course), both((lang) => course[lang].title), (lang) => {
      if (course.body) {
        const file = `${course.code}${lang === "en" ? "" : `.${lang}`}.md`;
        return [readFileSync(path.join(HERE, "pages", file), "utf8").trim()];
      }
      const t = text[lang];
      const pre = course.pre.map((code) => {
        const target = byCode.get(code);
        return target ? link(target, target[lang].title) : code;
      });
      return [
        course[lang].about,
        `| ${t.code} | ${t.units} | ${t.pre} |\n| --- | --- | --- |\n| ${course.code} | ${course.units} | ${pre.join(lang === "ar" ? "، " : ", ") || t.none} |`,
        `## ${t.topics}`,
        course[lang].topics.map((topic) => `- ${topic}`).join("\n"),
        ...ownNotes(course.code, lang),
      ];
    });
  }
}

const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
manifest.generatedFiles = [
  ...manifest.generatedFiles.filter((entry) => entry.outputPath.split(/[/.]/)[0] !== ROOT),
  ...entries,
];
writeFileSync(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Bachelor's section: ${entries.length} pages in 2 languages.`);
