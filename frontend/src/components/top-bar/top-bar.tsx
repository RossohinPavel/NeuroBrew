import { UserRound } from "lucide-react";
import { TopBarBreadcrumb } from "./breadcrumb";
import { UnauthenticatedNavigation } from "./navigation/unauth";


export function TopBar({ authorized }: { authorized: boolean }) {
  return (
    <header className="min-h-[56px]">
      <div className="flex items-center justify-between px-[15px] py-[10px]">
        <TopBarBreadcrumb />
        <div className="flex h-9 min-w-44 items-center justify-end">
          {authorized ? (
            <span className="grid size-8 place-items-center rounded-full bg-muted">
              <UserRound
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
            </span>
          ) : (
            <UnauthenticatedNavigation />
          )}
        </div>
      </div>
    </header>
  );
}
