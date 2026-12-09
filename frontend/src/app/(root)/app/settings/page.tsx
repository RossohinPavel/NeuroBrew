import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getApiOption, getPayload } from "@/entities/session";
import { UpdateUserProfileForm } from "@/features/update-user-profile";
import { getProfile } from "@/shared/api/generated/endpoints";
import { Separator } from "@/shared/shadcn/ui/separator";


export const instant = false;

/** Показывает публичный профиль текущего пользователя в настройках. */
export default async function Page() {
  const cookieStore = await cookies();
  const payload = getPayload(cookieStore);
  const apiOptions = getApiOption(cookieStore);

  if (payload === undefined || apiOptions === undefined) {
    redirect("/app/login");
  }

  const result = await getProfile(apiOptions);

  if (result.status !== 200) {
    throw new Error(`Failed to load profile: ${result.status}`);
  }

  return (
    <main className="flex-1">
      <h1 className="mt-6 text-2xl">Профиль</h1>
      <Separator className="mt-4" />
      <UpdateUserProfileForm className="mt-6" publicProfile={result.data} />
    </main>
  );
}
