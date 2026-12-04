import { OverviewTab } from "@/components/overview-tab";
import { ProjectsTab } from "@/components/projects-tab";
import { UserProjects } from "@/entities/project";


export const instant = false;

/** Показывает вкладку профиля, выбранную в параметрах адреса. */
export default async function Page({
  params,
  searchParams,
}: PageProps<"/[username]">) {
  const [{ username }, { tab }] = await Promise.all([params, searchParams]);

  let content = <OverviewTab username={username} />;
  
  if (tab === "projects") {
    content = (
      <ProjectsTab username={username}>
        <UserProjects className="pt-1.5" username={username} />
      </ProjectsTab>
    );
  }

  return (
    <main className="mt-2 flex min-h-0 flex-1">
      <div className="mx-auto w-full max-w-[1280px]">
        {content}
      </div>
    </main>
  );
}
