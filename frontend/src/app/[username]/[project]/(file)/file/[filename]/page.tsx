import { File } from "@/entities/file";


export const instant = false;

/** Передает параметры маршрута сущности файла. */
export default async function Page({
  params,
}: PageProps<"/[username]/[project]/file/[filename]">) {
  const { username, project, filename } = await params;

  return (
    <main className="min-w-0 flex-1 p-4">
      <File
        username={username}
        projectName={project}
        fileName={decodeURIComponent(filename)}
      />
    </main>
  );
}
