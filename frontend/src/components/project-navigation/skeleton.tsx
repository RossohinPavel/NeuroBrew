import { Tabs, TabsList, TabsTrigger } from "@/shared/shadcn/ui/tabs";


/** Показывает вкладку файлов во время загрузки навигации проекта. */
export function ProjectNavigationSkeleton() {
  return (
    <Tabs value="files">
      <TabsList variant="line" render={<nav inert />}>
        <TabsTrigger value="files">Files</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
