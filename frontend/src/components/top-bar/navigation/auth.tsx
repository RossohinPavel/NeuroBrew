"use client";

import { cn } from "cn";
import Link from "next/link";
import { useState } from "react";
import { getGetAvatarUrl } from "@/shared/api/browser/endpoints/users/users";
import type { GetUser200 } from "@/shared/api/server/models/getUser200";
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


/** Отображает навигацию для авторизованного пользователя. */
export function AuthenticatedNavigation({
  user,
  className,
}: {
  user: GetUser200;
  className?: string;
}) {
  const [value, setValue] = useState<string | null>(null);

  const { avatarUuid, username } = user;
  const profileHref = encodeURI(`/${username}`);

  return (
    <NavigationMenu
      align="end"
      aria-label="Основная навигация"
      className={cn("max-w-none flex-none", className)}
      value={value}
      onValueChange={(nextValue, eventDetails) => {
        if (eventDetails.reason === "trigger-hover") {
          return;
        }

        setValue(nextValue as string | null);
      }}
    >
      <NavigationMenuList className="flex-none">
        <NavigationMenuItem
          className="flex"
          value="user-menu"
        >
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
            <Avatar className="overflow-hidden">
              {avatarUuid && (
                <AvatarImage
                  className="absolute inset-0"
                  src={getGetAvatarUrl(avatarUuid)}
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
