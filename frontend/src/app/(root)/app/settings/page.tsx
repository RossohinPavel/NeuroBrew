import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getApiOptions } from "@/entities/session";
import { UpdateAvatarForm } from "@/features/user/update-avatar";
import { UpdateUserProfileForm } from "@/features/user/update-profile";
import { getProfile } from "@/shared/api/generated/endpoints";
import { Separator } from "@/shared/shadcn/ui/separator";


export const instant = false;

/** Показывает публичный профиль текущего пользователя в настройках. */
export default async function Page() {
  const cookieStore = await cookies();
  const apiOptions = getApiOptions(cookieStore);

  if (apiOptions === undefined) {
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
      <div className="mt-6 grid grid-cols-3 items-start gap-6">
        <UpdateUserProfileForm
          className="col-span-2"
          publicProfile={result.data}
        />
        <Suspense fallback={null}>
          <UpdateAvatarForm className="justify-self-center" />
        </Suspense>
      </div>
    </main>
  );
}
