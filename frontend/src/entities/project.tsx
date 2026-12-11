import { RiStarLine } from "@remixicon/react";
import { cacheLife, cacheTag } from "next/cache";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listProjects, lookupProject } from "@/shared/api/generated/endpoints";
import { Button } from "@/shared/shadcn/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemSeparator,
  ItemTitle,
} from "@/shared/shadcn/ui/item";
import { buildUriPath } from "@/shared/utils";
import type { ComponentProps } from "react";


/** Загружает проект пользователя и показывает его название и дату создания. */
export async function Project({
  username,
  name,
}: {
  username: string;
  name: string;
}) {
  "use cache: remote";

  cacheLife("minutes");
  cacheTag(`project:${username}:${name}`);

  const response = await lookupProject({ username, name });

  if (response.status !== 200) {
    notFound();
  }

  const project = response.data;
  const createdAt = new Date(project.createdAt)
    .toLocaleDateString("ru-RU", { timeZone: "Europe/Moscow" });

  return (
    <>
      <h1 className="text-xl font-semibold">{project.name}</h1>
      <p className="text-sm text-muted-foreground">
        Дата создания: <time dateTime={project.createdAt}>{createdAt}</time>
      </p>
    </>
  );
}

/** Загружает и показывает кешируемый список проектов пользователя. */
export async function UserProjects({
  username,
  ...props
}: ComponentProps<typeof ItemGroup> & { username: string }) {
  "use cache: remote";

  cacheLife("hours");
  cacheTag(`projects:${username}`);

  const response = await listProjects({ username });

  if (response.status !== 200) {
    notFound();
  }

  return (
    <ItemGroup {...props}>
      {response.data.map((project) => (
        <Item
          key={project.id}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-start py-0"
        >
          <ItemContent className="min-w-0">
            <ItemTitle className="text-xl font-bold">
              <Link href={buildUriPath(username, project.name)}>
                {project.name}
              </Link>
            </ItemTitle>
            {project.description && (
              <ItemDescription className="text-base">
                {project.description}
              </ItemDescription>
            )}
            <time className="mt-1 text-muted-foreground text-sm" dateTime={project.updatedAt}>
              Обновлено: {new Date(project.updatedAt).toLocaleDateString("ru-RU")}
            </time>
          </ItemContent>
          <ItemActions className="self-start">
            <Button disabled type="button" variant="outline">
              <RiStarLine aria-hidden="true" />
              Star
            </Button>
          </ItemActions>
          <ItemSeparator className="col-span-full mt-3 mb-1.5" />
        </Item>
      ))}
    </ItemGroup>
  );
}
