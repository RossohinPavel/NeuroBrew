import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "@/entities/session";


export const instant = false;

/** Показывает заглушку настроек пользователю с сессией. */
export default async function Page() {
  const cookieStore = await cookies();
  const payload = getPayload(cookieStore);

  if (payload === undefined) {
    redirect("/app/login");
  }

  return (
    <main className="mx-auto w-full max-w-3xl flex-1">
      <h1 className="mt-6 text-2xl">Настройки</h1>
      <p className="mt-4 text-muted-foreground">Раздел в разработке.</p>
    </main>
  );
}
