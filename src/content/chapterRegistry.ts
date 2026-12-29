import type { ComponentType } from "react";

export interface ChapterModule {
  components: Record<string, ComponentType<any>>;
  sections: Record<string, ComponentType<any>>;
}

const LOADERS: Record<string, () => Promise<ChapterModule>> = {
  "01": () => import("./registry/ch01"),
  "02": () => import("./registry/ch02"),
  "03": () => import("./registry/ch03"),
  "04": () => import("./registry/ch04"),
  "05": () => import("./registry/ch05"),
  "06": () => import("./registry/ch06"),
  "07": () => import("./registry/ch07"),
};

const cache = new Map<string, ChapterModule>();

export function getCachedChapter(chapterNumber: string): ChapterModule | undefined {
  return cache.get(chapterNumber);
}

export async function loadChapter(
  chapterNumber: string
): Promise<ChapterModule | undefined> {
  const cached = cache.get(chapterNumber);
  if (cached) return cached;
  const loader = LOADERS[chapterNumber];
  if (!loader) return undefined;
  const mod = await loader();
  cache.set(chapterNumber, mod);
  return mod;
}
