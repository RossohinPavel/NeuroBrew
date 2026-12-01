import { cacheLife, cacheTag } from "next/cache";
import { listFiles } from "@/shared/api/generated/endpoints";
import type { ListFiles200Item } from "@/shared/api/generated/models";


/** Загружает файлы проекта и группирует их по типам для отображения. */
export const filesByType = async (username: string, projectName: string) => {
  "use cache: remote";

  cacheLife("minutes");
  cacheTag(`files:${username}:${projectName}`);

  const response = await listFiles({ username, projectName });

  if (response.status !== 200) {
    throw new Error("Failed to load project files.");
  }

  const groupedFiles = response.data.reduce<
    Record<ListFiles200Item["type"], ListFiles200Item[]>
  >((groups, file) => {
    groups[file.type].push(file);

    return groups;
  }, {
    agentsmd: [],
    rule: [],
    skill: [],
  });

  return groupedFiles;
};
