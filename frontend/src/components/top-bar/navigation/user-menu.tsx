"use client";

import { Avatar } from "@base-ui/react/avatar";
import { Menu } from "@base-ui/react/menu";
import { UserRound } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/shadcn/ui/button";
import { Separator } from "@/shared/shadcn/ui/separator";
import type { GetUser200 } from "@/shared/api/generated/models/getUser200";
import styles from "./user-menu.module.css";


export function UserMenu({ user }: { user?: Pick<GetUser200, "avatar" | "username"> }) {
  if (!user) {
    return (
      <span className={styles.placeholder}>
        <UserRound
          className="size-4"
          aria-hidden="true"
        />
      </span>
    );
  }

  const { avatar, username } = user;
  const profileHref = `/${encodeURIComponent(username)}`;

  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            aria-label={`Меню пользователя ${username}`}
          />
        }
      >
        <Avatar.Root className="relative size-full overflow-hidden rounded-full bg-muted">
          {avatar && (
            <Avatar.Image
              className="size-full object-cover"
              src={avatar}
              alt=""
            />
          )}
          <Avatar.Fallback className="absolute inset-0 grid place-items-center text-sm">
            {username.charAt(0).toUpperCase()}
          </Avatar.Fallback>
        </Avatar.Root>
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner
          align="end"
          sideOffset={8}
          className="z-50"
        >
          <Menu.Popup
            className={styles.popup}
            aria-label="Основная навигация"
          >
            <Menu.LinkItem
              className={styles.link}
              closeOnClick
              render={<Link href={profileHref} />}
            >
              Profile
            </Menu.LinkItem>
            <Menu.LinkItem
              className={styles.link}
              closeOnClick
              render={<Link href="/app/settings" />}
            >
              Settings
            </Menu.LinkItem>
            <Separator className="my-1" />
            <Menu.LinkItem
              className={styles.link}
              closeOnClick
              render={<Link href="/app/logout" />}
            >
              Log Out
            </Menu.LinkItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
