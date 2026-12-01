import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "@/entities/session";
import { NewProjectForm } from "@/features/new-project";
import { buildUriPath } from "@/shared/utils";


export const instant = false;

/** Показывает форму создания проекта владельцу профиля. */
export default async function Page({ params }: PageProps<"/[username]/new">) {
  const [{ username }, cookieStore] = await Promise.all([params, cookies()]);
  const payload = getPayload(cookieStore);

  if (payload === undefined) {
    redirect("/app/login");
  }

  if (payload.username !== username) {
    redirect(buildUriPath(payload.username, "new"));
  }

  return (
    <main className="grid flex-1 place-items-center">
      <NewProjectForm />
    </main>
  );
}
