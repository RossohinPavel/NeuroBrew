import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from "@/shared/shadcn/ui/breadcrumb";
import { BreadcrumbItems } from "./breadcrumb-items";


/** Показывает логотип и загружает элементы навигации по текущему пути. */
export function TopBarBreadcrumb() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/" />}>
            <Image
              src="/NeuroBrew.svg"
              width={188}
              height={28}
              alt="NeuroBrew"
              loading="eager"
            />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <Suspense fallback={null}>
          <BreadcrumbItems />
        </Suspense>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
