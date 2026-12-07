"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react";
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/shared/shadcn/ui/breadcrumb";


/** Показывает уровни текущего пути после ссылки на главную. */
export function BreadcrumbItems() {
  const pathname = usePathname();
  // Намеренно не используем encodeURIComponent и decodeURIComponent:
  // имена профиля и проекта допускают только латинские буквы, цифры и дефис.
  let previousHref = "";
  let visibleCount = 0;

  return (
    <>
      {pathname.split("/").map((name, index, segments) => {
        if (name === "" || name === "app" || ++visibleCount > 2) {
          previousHref += `${name}/`;
          return null;
        }

        const href = `${previousHref}${name}`;
        previousHref = `${href}/`;
        const isCurrent = visibleCount === 2 || index === segments.length - 1;

        return (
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
        );
      })}
    </>
  );
}
