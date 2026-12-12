import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { getPayload } from "@/entities/session";
import { CreateFileForm } from "@/features/file/create";


export const instant = false;

/** Показывает форму создания файла владельцу проекта. */
export default async function Page({
  params,
  searchParams,
}: PageProps<"/[username]/[project]/new">) {
  const [{ username, project }, { type }, cookieStore] = await Promise.all([
    params,
    searchParams,
    cookies(),
  ]);
  const payload = getPayload(cookieStore);

  if (payload === undefined) {
    redirect("/app/login");
  }

  if (payload.username !== username) {
    notFound();
  }

  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col p-4">
      <CreateFileForm
        project={project}
        type={typeof type === "string" ? type : undefined}
        username={username}
      />
    </main>
  );
}
