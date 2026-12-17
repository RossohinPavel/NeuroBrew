import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { LogoutForm } from "@/features/auth/logout";


export const instant = false;

/** Показывает подтверждение выхода пользователям с сессией. */
export default async function Page() {
  const cookieStore = await cookies();

  if (!session.has(cookieStore)) {
    redirect("/app/login");
  }

  return (
    <main className="grid flex-1 place-items-center">
      <LogoutForm />
    </main>
  );
}
