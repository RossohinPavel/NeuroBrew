import Link from "next/link";
import { UserProjects } from "@/entities/project";
import { Button } from "@/shared/shadcn/ui/button";
import { Separator } from "@/shared/shadcn/ui/separator";


/** Показывает вкладку проектов и действие создания для владельца профиля. */
export function ProjectsTab({
  username,
  isAuthor,
}: {
  username: string;
  isAuthor: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-3">
        <div>Проекты</div>
        {isAuthor && (
          <Button nativeButton={false} render={<Link href="/new" />}>
            New
          </Button>
        )}
      </div>
      <div className="px-3">
        <Separator />
      </div>
      <UserProjects className="pt-1.5" username={username} />
    </div>
  );
}
