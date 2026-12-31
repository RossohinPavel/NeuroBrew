import { redirect } from "next/navigation";
import { isAuthorized } from "@/entities/session";
import { RegisterForm } from "@/features/auth/register";


export const instant = false;

/** Показывает форму регистрации гостям и перенаправляет пользователей с сессией. */
export default async function Page() {
  if (await isAuthorized()) redirect("/");

  return (
    <main className="grid flex-1 place-items-center">
      <RegisterForm />
    </main>
  );
}
