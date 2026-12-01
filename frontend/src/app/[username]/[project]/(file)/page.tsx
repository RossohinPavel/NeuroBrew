import { Project } from "@/entities/project";


export const instant = false;

/** Передает параметры маршрута сущности проекта. */
export default async function Page({ params }: PageProps<"/[username]/[project]">) {
  const { username, project } = await params;

  return (
    <main className="min-w-0 flex-1">
      <div className="flex flex-col gap-2 p-4">
        <Project username={username} name={project} />
      </div>
    </main>
  );
}
