import { serverFetchWithSession } from "@/entities/session";
import { getUser } from "@/shared/api/generated/endpoints/user/user";
import { UserMenu } from "./user-menu";


export async function AuthenticatedNavigation() {
  const user = await getUser(undefined, serverFetchWithSession);

  return <UserMenu user={user} />;
}
