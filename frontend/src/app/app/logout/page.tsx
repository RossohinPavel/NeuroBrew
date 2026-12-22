import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_HINT_COOKIE } from "@/entities/auth";
import { LogoutConfirmation } from "@/features/auth/logout";


export const instant = false;

/** Показывает подтверждение выхода пользователям с сессией. */
export default async function Page() {
  const cookieStore = await cookies();

  if (!cookieStore.has(SESSION_HINT_COOKIE)) {
    redirect("/app/login");
  }

  return (
    <main className="grid flex-1 place-items-center">
      <LogoutConfirmation />
    </main>
  );
}
