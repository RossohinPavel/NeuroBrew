import { cacheLife, cacheTag } from "next/cache";
import { listFiles, lookupFile } from "@/shared/api/generated/endpoints";
import type { ListFiles200Item } from "@/shared/api/generated/models";


/** Загружает файл проекта и показывает его имя и содержимое. */
export async function File({ username, projectName, fileName }: {
  username: string;
  projectName: string;
  fileName: string;
}) {
  "use cache: remote";

  cacheLife("minutes");
  cacheTag(`file:${username}:${projectName}:${fileName}`);

  const response = await lookupFile({
    username,
    projectName,
    name: fileName,
  });

  if (response.status !== 200) {
    throw new Error("Failed to load project file.");
  }

  return (
    <div>
      <h1 className="text-xl font-semibold">{response.data.name}</h1>
      <pre className="whitespace-pre-wrap">{response.data.content}</pre>
    </div>
  );
}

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
