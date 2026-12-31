import { redirect } from "next/navigation";
import { isAuthorized } from "@/entities/session";
import { LoginForm } from "@/features/auth/login";


export const instant = false;

/** Показывает форму входа гостям и перенаправляет пользователей с сессией. */
export default async function Page() {
  if (await isAuthorized()) redirect("/");

  return (
    <main className="grid flex-1 place-items-center">
      <LoginForm />
    </main>
  );
}
