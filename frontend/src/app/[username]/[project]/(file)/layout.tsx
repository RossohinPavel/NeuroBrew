import { cookies } from "next/headers";
import { FileSidebar } from "@/components/file-sidebar";
import { getPayload } from "@/entities/session";
import { SidebarProvider } from "@/shared/shadcn/ui/sidebar";


export const instant = false;

/** Показывает список файлов рядом с содержимым проекта. */
export default async function Layout(props: LayoutProps<"/[username]/[project]">) {
  const [{ username, project }, cookieStore] = await Promise.all([
    props.params,
    cookies(),
  ]);
  const isAuthor = getPayload(cookieStore)?.username === username;

  return (
    <SidebarProvider className="min-h-0 flex-1">
      <FileSidebar
        username={username}
        project={project}
        isAuthor={isAuthor}
      />
      {props.children}
    </SidebarProvider>
  );
}
