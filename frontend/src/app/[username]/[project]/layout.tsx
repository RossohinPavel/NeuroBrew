import { Suspense } from "react";
import {
  ProjectNavigation,
  ProjectNavigationSkeleton,
} from "@/components/project-navigation";
import { Separator } from "@/shared/shadcn/ui/separator";


/** Показывает навигацию над содержимым проекта. */
export default function Layout({ children }: LayoutProps<"/[username]/[project]">) {
  return (
    <>
      <Suspense fallback={<ProjectNavigationSkeleton />}>
        <ProjectNavigation />
      </Suspense>
      <Separator />
      {children}
    </>
  );
}
