import { TopBarBreadcrumb } from "./breadcrumb";
import { AuthenticatedNavigation } from "./navigation/auth";
import { UnauthenticatedNavigation } from "./navigation/unauth";


export function TopBar({ authorized }: { authorized: boolean }) {
  return (
    <header className="min-h-[56px]">
      <div className="flex items-center justify-between px-[15px] py-[10px]">
        <TopBarBreadcrumb />
        <div className="flex h-9 min-w-44 items-center justify-end">
          {authorized ? <AuthenticatedNavigation /> : <UnauthenticatedNavigation />}
        </div>
      </div>
    </header>
  );
}
