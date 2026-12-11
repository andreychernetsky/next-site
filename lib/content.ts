import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';

const siteSchema = z.object({
  meta: z.object({
    title: z.string(),
    subtitle: z.string(),
    studio: z.string(),
    site: z.string(),
    community: z.string(),
    youtube: z.string(),
    telegram: z.string(),
    phone: z.string(),
    phoneRaw: z.string(),
    city: z.string(),
    preview: z.string().optional(),
  }),
  hero: z.object({
    title: z.string(),
    subtitle: z.string(),
    lead: z.string(),
  }),
  directions: z.array(
    z.object({
      num: z.string(),
      title: z.string(),
      text: z.string(),
      href: z.string(),
    }),
  ),
  about: z.object({
    title: z.string(),
    items: z.array(z.string()),
  }),
  audience: z.array(
    z.object({
      tag: z.string(),
      title: z.string(),
      text: z.string(),
    }),
  ),
  cta: z.object({ title: z.string(), text: z.string() }),
});

const moduleSchema = z.object({
  number: z.number().int().min(1),
  title: z.string(),
  plannedLessons: z.number().int().min(0),
  summary: z.string(),
  topics: z.array(z.string()).default([]),
  openLessons: z.array(z.number().int().min(1)).optional(),
});

export const blockSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('heading'), text: z.string(), id: z.string().optional() }),
  z.object({ type: z.literal('text'), html: z.string() }),
  z.object({ type: z.literal('image'), src: z.string(), alt: z.string() }),
  z.object({ type: z.literal('audio'), src: z.string(), title: z.string().optional() }),
  z.object({ type: z.literal('file'), href: z.string(), label: z.string() }),
  z.object({
    type: z.literal('answer'),
    title: z.string(),
    src: z.string(),
    alt: z.string(),
    text: z.string().optional(),
  }),
  z.object({
    type: z.literal('quiz'),
    title: z.string().optional(),
    items: z.array(
      z.object({
        q: z.string(),
        a: z.string().default(''),
        image: z.object({ src: z.string(), alt: z.string() }).optional(),
      }),
    ),
  }),
]);

const lessonSchema = z.object({
  module: z.number().int().min(1),
  order: z.number().int().min(1),
  title: z.string(),
  quote: z.object({ text: z.string(), author: z.string().optional() }).nullish(),
  tasks: z.array(z.object({ id: z.string(), title: z.string() })).default([]),
  blocks: z.array(blockSchema).default([]),
});

export type Site = z.infer<typeof siteSchema>;
export type Module = z.infer<typeof moduleSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type Block = z.infer<typeof blockSchema>;

const contentRoot = path.join(process.cwd(), 'content');

function readYaml<T>(relativePath: string, schema: z.ZodType<T>): T {
  const file = path.join(contentRoot, relativePath);
  const raw = parse(fs.readFileSync(file, 'utf8'));
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Ошибка в content/${relativePath}: ${result.error.message}`);
  }
  return result.data;
}

export function getSite(): Site {
  return readYaml('site/info.yaml', siteSchema);
}

export function getModules(): Module[] {
  const dir = path.join(contentRoot, 'modules');
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.yaml'))
    .map((file) => readYaml(`modules/${file}`, moduleSchema))
    .sort((a, b) => a.number - b.number);
}

export function getLessons(): Lesson[] {
  const dir = path.join(contentRoot, 'lessons');
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.yaml'))
    .map((file) => readYaml(`lessons/${file}`, lessonSchema))
    .sort((a, b) => a.module - b.module || a.order - b.order);
}

export function getModuleLessons(moduleNumber: number): Lesson[] {
  return getLessons().filter((lesson) => lesson.module === moduleNumber);
}

export function getLesson(moduleNumber: number, order: number): Lesson | undefined {
  return getLessons().find((lesson) => lesson.module === moduleNumber && lesson.order === order);
}
