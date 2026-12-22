"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@/shared/shadcn/ui/breadcrumb";


/** Показывает раздел приложения или ссылки на пользователя и его проект. */
export function BreadcrumbItems() {
  const pathname = usePathname();
  // Намеренно не используем encodeURIComponent и decodeURIComponent:
  // имена профиля и проекта допускают только латинские буквы, цифры и дефис.
  const [, first, second] = pathname.split("/");

  if (!first) {
    return null;
  }

  if (first === "app") {
    if (!second) {
      return null;
    }

    const href = `/app/${second}`;

    return (
      <>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink
            render={<Link href={href} />}
            className="text-foreground"
            aria-current="page"
          >
            {second}
          </BreadcrumbLink>
        </BreadcrumbItem>
      </>
    );
  }

  const userHref = `/${first}`;
  const projectHref = second ? `${userHref}/${second}` : "";

  return (
    <>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink
          render={<Link href={userHref} />}
          className={pathname === userHref ? "text-foreground" : undefined}
          aria-current={pathname === userHref ? "page" : undefined}
        >
          {first}
        </BreadcrumbLink>
      </BreadcrumbItem>
      {second && (
        <>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink
              render={<Link href={projectHref} />}
              className={pathname === projectHref ? "text-foreground" : undefined}
              aria-current={pathname === projectHref ? "page" : undefined}
            >
              {second}
            </BreadcrumbLink>
          </BreadcrumbItem>
        </>
      )}
    </>
  );
}
