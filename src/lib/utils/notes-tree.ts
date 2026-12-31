import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

export interface MigrationEntry {
  sourcePath: string;
  outputPath: string;
  title: string;
  slug: string;
  /** Titles by locale, for pages that exist in more than one language. */
  titles?: Record<string, string>;
  /** Position among siblings; entries without one are sorted by title. */
  order?: number;
}

export interface MigrationManifest {
  generatedFiles: MigrationEntry[];
}

export interface NotesNode {
  slug: string;
  title: string;
  outputPath: string;
  order?: number;
  children: NotesNode[];
}

// The Notion manifest exists only where the pipeline has run; the bachelor's one
// is committed. Either can be missing.
const MANIFEST_PATHS = [
  path.join(process.cwd(), "content", "migration-manifest.json"),
  path.join(process.cwd(), "notes", "bachelor-manifest.json"),
];

export function loadManifest(): MigrationManifest | null {
  const manifests = MANIFEST_PATHS.filter((file) => existsSync(file)).map(
    (file) => JSON.parse(readFileSync(file, "utf8")) as MigrationManifest
  );
  if (manifests.length === 0) return null;
  return { generatedFiles: manifests.flatMap((manifest) => manifest.generatedFiles) };
}

function humanizeSegment(segment: string): string {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\bIi\b/g, "II")
    .replace(/\bIii\b/g, "III")
    .replace(/\bIv\b/g, "IV");
}

function titleFromSegments(segments: string[]): string {
  const last = segments[segments.length - 1];
  if (!last) return "Notes";
  return humanizeSegment(last);
}

function compareNodes(a: NotesNode, b: NotesNode): number {
  if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
  return a.title.localeCompare(b.title);
}

export function buildNotesTree(
  manifest: MigrationManifest,
  rootTitle = "Notes",
  locale = "en"
): NotesNode {
  const root: NotesNode = {
    slug: "",
    title: rootTitle,
    outputPath: "",
    children: [],
  };

  for (const entry of manifest.generatedFiles) {
    const title = entry.titles?.[locale] ?? entry.title;
    const parts = entry.outputPath.replace(/\.md$/, "").split("/");
    let current = root;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;

      const isLeaf = i === parts.length - 1;
      const existing = current.children.find((child) => child.slug === part);

      if (existing) {
        // A page can be both an index and a parent (e.g. /mssd has children
        // and also has its own mssd.md fragment). Enrich the existing node
        // when we later encounter its leaf entry.
        if (isLeaf && !existing.outputPath) {
          existing.title = title;
          existing.outputPath = entry.outputPath;
          existing.order = entry.order;
        }
        current = existing;
      } else {
        const node: NotesNode = {
          slug: part,
          title: isLeaf ? title : titleFromSegments(parts.slice(0, i + 1)),
          outputPath: isLeaf ? entry.outputPath : "",
          order: isLeaf ? entry.order : undefined,
          children: [],
        };
        current.children.push(node);
        current.children.sort(compareNodes);
        current = node;
      }
    }
  }

  return root;
}

export function findNodeBySlug(tree: NotesNode, slug: string[]): NotesNode | null {
  let current: NotesNode | undefined = tree;
  for (const part of slug) {
    current = current.children.find((child) => child.slug === part);
    if (!current) return null;
  }
  return current ?? null;
}

export function getBreadcrumbs(tree: NotesNode, slug: string[]): NotesNode[] {
  const breadcrumbs: NotesNode[] = [tree];
  let current: NotesNode | undefined = tree;
  for (const part of slug) {
    current = current.children.find((child) => child.slug === part);
    if (!current) break;
    breadcrumbs.push(current);
  }
  return breadcrumbs;
}
