import { cookies } from "next/headers";
import { OverviewTab } from "@/components/overview-tab";
import { ProjectsTab } from "@/components/projects-tab";
import { getPayload } from "@/entities/session";


export const instant = false;

/** Показывает вкладку профиля, выбранную в параметрах адреса. */
export default async function Page({
  params,
  searchParams,
}: PageProps<"/[username]">) {
  const [{ username }, { tab }, cookieStore] = await Promise.all([
    params,
    searchParams,
    cookies(),
  ]);
  const isAuthor = getPayload(cookieStore)?.username === username;

  let content = <OverviewTab username={username} />;
  
  if (tab === "projects") {
    content = <ProjectsTab username={username} isAuthor={isAuthor} />;
  }

  return (
    <main className="mt-2 flex min-h-0 flex-1">
      <div className="mx-auto w-full max-w-[1280px]">
        {content}
      </div>
    </main>
  );
}
