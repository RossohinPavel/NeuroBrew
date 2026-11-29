import { RiArrowRightSLine } from "@remixicon/react";
import { cacheLife, cacheTag } from "next/cache";
import Link from "next/link";
import { listProjects } from "@/shared/api/generated/endpoints";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemTitle,
} from "@/shared/shadcn/ui/item";
import { buildUriPath } from "@/shared/utils";
import type { ComponentProps } from "react";


/** Загружает и показывает приватно кешируемый список проектов пользователя. */
export async function MyProjectsList({
  username,
  ...props
}: ComponentProps<typeof ItemGroup> & { username: string }) {
  "use cache: private";

  cacheLife({ stale: 900 }); // 15 минут
  cacheTag("my-projects");

  const response = await listProjects({ username });

  if (response.status !== 200) {
    throw new Error("Failed to load the user's projects.");
  }

  return (
    <ItemGroup {...props}>
      {response.data.map((project) => (
        <Item
          key={project.id}
          render={(
            <Link href={buildUriPath(username, project.name)} />
          )}
          size="sm"
          variant="outline"
        >
          <ItemContent>
            <ItemTitle>{project.name}</ItemTitle>
          </ItemContent>
          <ItemActions>
            <RiArrowRightSLine aria-hidden="true" className="size-4" />
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}
