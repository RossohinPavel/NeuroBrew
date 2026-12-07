"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/shared/shadcn/ui/breadcrumb";


/** Показывает выбранные уровни текущего пути после ссылки на главную. */
export function BreadcrumbItems() {
  const pathname = usePathname();

  if (pathname === "/") {
    return null;
  }

  // Намеренно не используем encodeURIComponent и decodeURIComponent:
  // имена профиля и проекта допускают только латинские буквы, цифры и дефис.
  const { breadcrumbs } = pathname
    .split("/")
    .filter(Boolean)
    .reduce(
      (accumulator, name) => {
        const href = `${accumulator.href}/${name}`;

        return {
          href,
          breadcrumbs: [
            ...accumulator.breadcrumbs,
            { name, href, isCurrent: href === pathname },
          ],
        };
      },
      {
        href: "",
        breadcrumbs: [] as { name: string; href: string; isCurrent: boolean }[],
      },
    );

  const visibleBreadcrumbs = breadcrumbs[0]?.name === "app"
    ? breadcrumbs.slice(1, 2)
    : breadcrumbs.slice(0, 2);

  return (
    <>
      {visibleBreadcrumbs.map(({ name, href, isCurrent }) => (
        <Fragment key={href}>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              render={<Link href={href} />}
              className={isCurrent ? "text-foreground" : undefined}
              aria-current={isCurrent ? "page" : undefined}
            >
              {name}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </Fragment>
      ))}
    </>
  );
}
