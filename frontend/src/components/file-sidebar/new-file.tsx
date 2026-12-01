import { RiAddLine } from "@remixicon/react";
import Link from "next/link";
import { Button } from "@/shared/shadcn/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/shared/shadcn/ui/dropdown-menu";
import { buildUriPath } from "@/shared/utils";


/** Показывает меню добавления содержимого только владельцу проекта. */
export function NewFile({
  username,
  project,
}: {
  username: string;
  project: string;
}) {
  const newFileHref = buildUriPath(username, project, "new");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            aria-label="Добавить"
            size="icon"
            variant="outline"
          />
        }
      >
        <RiAddLine />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" side="right">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Добавить</DropdownMenuLabel>
          <DropdownMenuItem render={<Link href={`${newFileHref}?type=rule`} />}>
            Правило
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={`${newFileHref}?type=skill`} />}>
            Скил
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
