import { Collapsible } from "@base-ui/react/collapsible";
import { RiArrowRightSLine, RiFileTextLine, RiFolderLine } from "@remixicon/react";
import Link from "next/link";
import { filesByType } from "@/entities/file";
import type { ListFiles200Item } from "@/shared/api/generated/models";
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/shared/shadcn/ui/sidebar";
import { buildUriPath } from "@/shared/utils";


/** Показывает файлы одного типа в раскрывающейся папке сайдбара. */
function FileFolder({ title, files, username, project }: {
  title: string;
  files: ListFiles200Item[];
  username: string;
  project: string;
}) {
  return (
    <Collapsible.Root className="group/collapsible" render={<SidebarMenuItem />}>
      <Collapsible.Trigger render={<SidebarMenuButton />}>
        <RiFolderLine aria-hidden="true" />
        <span>{title}</span>
        <RiArrowRightSLine
          aria-hidden="true"
          className="ml-auto transition-transform duration-20 group-data-open/collapsible:rotate-90"
        />
      </Collapsible.Trigger>
      <Collapsible.Panel>
        <SidebarMenuSub>
          {files.map((file) => (
            <SidebarMenuSubItem key={file.id}>
              <SidebarMenuSubButton
                render={<Link href={buildUriPath(username, project, "file", file.name)} />}
              >
                <RiFileTextLine aria-hidden="true" />
                <span>{file.name}</span>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))}
        </SidebarMenuSub>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

/** Загружает файлы проекта и показывает папки правил и скилов. */
export async function FileSidebarContent({ username, project }: {
  username: string;
  project: string;
}) {
  const files = await filesByType(username, project);

  return (
    <>
      {files.rule.length > 0 && (
        <FileFolder
          files={files.rule}
          title="Правила"
          username={username}
          project={project}
        />
      )}
      {files.skill.length > 0 && (
        <FileFolder
          files={files.skill}
          title="Скилы"
          username={username}
          project={project}
        />
      )}
      {files.agentsmd.map((file) => (
        <SidebarMenuItem key={file.id}>
          <SidebarMenuButton
            render={<Link href={buildUriPath(username, project, "file", file.name)} />}
          >
            <RiFileTextLine aria-hidden="true" />
            <span>{file.name}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </>
  );
}
