"use client";

import Link from "next/link";
import { useState } from "react";
import type { GetUser200 } from "@/shared/api/generated/models";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/shadcn/ui/avatar";
import { Button } from "@/shared/shadcn/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/shared/shadcn/ui/navigation-menu";
import { Separator } from "@/shared/shadcn/ui/separator";
import { buildUriPath } from "@/shared/utils";


/** Отображает навигацию для авторизованного пользователя. */
export function AuthenticatedNavigation({ user }: { user: GetUser200 }) {
  const [value, setValue] = useState<string | null>(null);
  const { avatar, username } = user;
  const profileHref = buildUriPath(username);

  return (
    <NavigationMenu
      align="end"
      aria-label="Основная навигация"
      value={value}
      onValueChange={(nextValue, eventDetails) => {
        if (eventDetails.reason === "trigger-hover") {
          return;
        }

        setValue(nextValue as string | null);
      }}
    >
      <NavigationMenuList>
        <NavigationMenuItem value="user-menu">
          <NavigationMenuTrigger
            className="size-8 rounded-full p-0 [&>svg]:hidden"
            render={
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                aria-label={`Меню пользователя ${username}`}
              />
            }
          >
            <Avatar>
              {avatar && (
                <AvatarImage
                  className="absolute inset-0"
                  src={avatar}
                  alt=""
                />
              )}
              <AvatarFallback className="absolute inset-0">
                {username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </NavigationMenuTrigger>
          <NavigationMenuContent className="min-w-40">
            <NavigationMenuLink
              href={profileHref}
              closeOnClick
              render={<Link href={profileHref} />}
            >
              Profile
            </NavigationMenuLink>
            <NavigationMenuLink
              href="/app/settings"
              closeOnClick
              render={<Link href="/app/settings" />}
            >
              Settings
            </NavigationMenuLink>
            <Separator className="my-1" />
            <NavigationMenuLink
              href="/app/logout"
              closeOnClick
              render={<Link href="/app/logout" />}
            >
              Log Out
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
