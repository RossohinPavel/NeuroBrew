"use client";

import Link from "next/link";
import { useParams, useSelectedLayoutSegment } from "next/navigation";
import { useAuth } from "@/entities/session/provider";
import { Tabs, TabsList, TabsTrigger } from "@/shared/shadcn/ui/tabs";
import { buildUriPath } from "@/shared/utils";


/** Показывает ссылки на разделы проекта и выделяет текущий раздел. */
export function ProjectNavigation() {
  const { username, project } = useParams<{
    username: string;
    project: string;
  }>();
  const segment = useSelectedLayoutSegment();
  const isAuthor = useAuth()?.username === username;

  return (
    <Tabs value={segment === "settings" ? "settings" : "files"}>
      <TabsList
        variant="line"
        aria-label="Навигация проекта"
        render={<nav />}
      >
        <TabsTrigger
          value="files"
          nativeButton={false}
          render={<Link href={buildUriPath(username, project)} />}
        >
          Files
        </TabsTrigger>
        {isAuthor && (
          <TabsTrigger
            value="settings"
            nativeButton={false}
            render={<Link href={buildUriPath(username, project, "settings")} />}
          >
            Settings
          </TabsTrigger>
        )}
      </TabsList>
    </Tabs>
  );
}
