import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "@/entities/session";
import { CreateProjectForm } from "@/features/project/create";
import {
  FieldDescription,
  FieldLegend,
  FieldSet,
} from "@/shared/shadcn/ui/field";


export const instant = false;

/** Показывает форму создания проекта пользователю с сессией. */
export default async function Page() {
  const cookieStore = await cookies();
  const payload = getPayload(cookieStore);

  if (payload === undefined) {
    redirect("/app/login");
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1">
      <FieldSet className="mt-6">
        <FieldLegend className="text-3xl!">Создание нового проекта</FieldLegend>
        <FieldDescription>
          Проект позволяет организовать инструкции агенту
        </FieldDescription>
        <CreateProjectForm className="mt-6" />
      </FieldSet>
    </main>
  );
}
