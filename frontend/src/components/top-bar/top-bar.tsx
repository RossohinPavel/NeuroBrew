import { getSessionOptions } from "@/entities/session";
import { getUser } from "@/shared/api/server/endpoints/user/user";
import { TopBarBreadcrumb } from "./breadcrumb";
import { AuthenticatedNavigation } from "./navigation/auth";
import { UnauthenticatedNavigation } from "./navigation/unauth";


export async function TopBar() {
  const sessionOptions = await getSessionOptions();
  let navigation = <UnauthenticatedNavigation />;

  if (sessionOptions) {
    const { data, status } = await getUser(sessionOptions);

    if (status === 200) {
      navigation = <AuthenticatedNavigation user={data} />;
    }
  }

  return (
    <header className="min-h-[56px]">
      <div className="flex items-center justify-between px-[15px] py-[10px]">
        <TopBarBreadcrumb />
        <div className="flex h-9 min-w-44 items-center justify-end">
          {navigation}
        </div>
      </div>
    </header>
  );
}
