import { Input } from "@/shared/shadcn/ui/input";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
} from "@/shared/shadcn/ui/sidebar";
import { FileSidebarContent } from "./content";
import { NewFile } from "./new-file";


/** Показывает поиск, создание файла и область списка файлов проекта. */
export function FileSidebar({
  username,
  project,
  isAuthor,
}: {
  username: string;
  project: string;
  isAuthor: boolean;
}) {
  return (
    <Sidebar
      aria-label="Файлы проекта"
      className="m-2 h-auto shrink-0 rounded-lg shadow-sm"
      collapsible="none"
    >
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Input aria-label="Поиск файлов" placeholder="Поиск файлов..." type="search" />
          {isAuthor && <NewFile username={username} project={project} />}
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Файлы</SidebarGroupLabel>
          <SidebarMenu>
            <FileSidebarContent username={username} project={project} />
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
