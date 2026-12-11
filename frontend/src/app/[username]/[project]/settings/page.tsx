import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getPayload } from "@/entities/session";
import { DeleteProjectForm } from "@/features/delete-project";
import { lookupProject } from "@/shared/api/generated/endpoints";
import { Card, CardContent } from "@/shared/shadcn/ui/card";


export const instant = false;

/** Показывает настройки проекта только владельцу сессии. */
export default async function Page({ params }: PageProps<"/[username]/[project]/settings">) {
  const [{ username, project }, cookieStore] = await Promise.all([params, cookies()]);
  const payload = getPayload(cookieStore);

  if (payload?.username !== username) {
    redirect("/");
  }

  const response = await lookupProject({ username, name: project });

  if (response.status !== 200) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1">
      <h1 className="mt-6 text-2xl">Основные настройки</h1>
      <h2 className="mt-8 text-xl text-destructive">Danger Zone</h2>
      <Card className="mt-4 gap-0 bg-transparent ring-destructive">
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">Удаление проекта</p>
            <p className="text-muted-foreground">
              После удаления проекта его нельзя будет восстановить.
            </p>
          </div>
          <DeleteProjectForm
            id={response.data.id}
            project={project}
            username={username}
          />
        </CardContent>
      </Card>
    </main>
  );
}
