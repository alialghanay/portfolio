/**
 * Writes the bachelor's section into content/ and lists its pages in
 * notes/bachelor-manifest.json, which the site merges with the Notion manifest.
 * Part of `pnpm notes:build`; runs before the HTML build. Unlike the Notion
 * notes, the generated result is committed, so the section works on Vercel.
 *
 * Each page is written twice: `page.md` (English) and `page.ar.md` (Arabic).
 */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { courses } from "./courses.mjs";
import { root, volumes } from "./volumes.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.join(HERE, "../../content");
const NOTES = path.join(HERE, "../../notes");
const ROOT = "bachelor";

const text = {
  en: {
    semester: "Semester",
    code: "Code", course: "Course", units: "Units", pre: "Prerequisites", none: "None",
    topics: "Topics", notes: "My notes",
  },
  ar: {
    semester: "الفصل",
    code: "الرمز", course: "المقرر", units: "الوحدات", pre: "المتطلبات السابقة", none: "لا يوجد",
    topics: "المواضيع", notes: "ملاحظاتي",
  },
};

const volumePath = (group) => `${ROOT}/${volumes[group - 1].slug}`;
const coursePath = (course) => `${volumePath(course.group)}/${course.code.toLowerCase()}`;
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

rmSync(path.join(CONTENT, ROOT), { recursive: true, force: true });
// The HTML build only adds files, so clear old pages or moved courses stay online.
rmSync(path.join(NOTES, ROOT), { recursive: true, force: true });
rmSync(path.join(NOTES, "assets", ROOT), { recursive: true, force: true });

const both = (make) => ({ en: make("en"), ar: make("ar") });

page(ROOT, both((lang) => root[lang].title), (lang) => [
  root[lang].body,
  `## ${root[lang].list}`,
  ...volumes.map((volume, i) => `[${volume[lang].title}](/${volumePath(i + 1)})`),
]);

for (const [i, volume] of volumes.entries()) {
  const group = i + 1;
  const list = courses.filter((course) => course.group === group);
  page(volumePath(group), both((lang) => volume[lang].title), (lang) => [
    `*${text[lang].semester} ${group}*`,
    volume[lang].intro,
    table(list, lang),
  ]);

  for (const course of list) {
    if (course.page === false) continue;
    const images = path.join(HERE, "pages", course.code);
    if (course.body && existsSync(images)) cpSync(images, path.join(CONTENT, coursePath(course)), { recursive: true });
    page(coursePath(course), both((lang) => course[lang].title), (lang) => {
      if (course.body) {
        const file = `${course.code}${lang === "en" ? "" : `.${lang}`}.md`;
        const body = readFileSync(path.join(HERE, "pages", file), "utf8").trim();
        return [body.replaceAll("{{files}}", coursePath(course))];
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

mkdirSync(NOTES, { recursive: true });
writeFileSync(path.join(NOTES, "bachelor-manifest.json"), `${JSON.stringify({ generatedFiles: entries }, null, 2)}\n`);
console.log(`Bachelor's section: ${entries.length} pages in 2 languages.`);
