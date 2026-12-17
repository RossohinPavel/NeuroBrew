import { cookies } from "next/headers";
import { Suspense } from "react";
import { ChangelogList } from "@/entities/changelog";
import { getCurrentUser } from "@/entities/current-user";
import { MyProjectsList } from "@/entities/my-projects";
import * as session from "@/entities/session";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/shadcn/ui/card";


export const instant = false;

/** Показывает лендинг гостям и дашборд пользователям с сессией. */
export default async function Page() {
  const cookieStore = await cookies();

  if (!session.has(cookieStore)) {
    return (
      <main className="min-h-0 flex-1">Лендинг</main>
    );
  }

  const user = await getCurrentUser();

  if (user === undefined) {
    throw new Error("Failed to load the current user for an existing session.");
  }

  return (
    <main className="flex min-h-0 flex-1 flex-col p-4">
      <div className="grid flex-1 grid-cols-4 gap-4">
        <section className="col-span-1">
          <Card className="h-full">
            <CardHeader className="border-b">
              <CardTitle>Мои проекты</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Этот компонент обязателен на основной странице. */}
              {/* Его результат нужно дождаться перед рендером. */}
              <MyProjectsList username={user.username} />
            </CardContent>
          </Card>
        </section>
        <section className="col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Фид</CardTitle>
            </CardHeader>
          </Card>
        </section>
        <section className="col-span-1">
          <Card className="h-full">
            <CardHeader className="border-b">
              <CardTitle>Ченджлог</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Этот компонент не обязателен на основной странице. */}
              {/* Его можно достримить впоследствии. */}
              <Suspense fallback={null}>
                <ChangelogList className="list-disc space-y-2 pl-4" />
              </Suspense>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
