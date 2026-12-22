import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_HINT_COOKIE } from "@/entities/auth";
import { RegisterForm } from "@/features/auth/register";


export const instant = false;

/** Показывает форму регистрации гостям и перенаправляет пользователей с сессией. */
export default async function Page() {
  const cookieStore = await cookies();

  if (cookieStore.has(SESSION_HINT_COOKIE)) {
    redirect("/");
  }

  return (
    <main className="grid flex-1 place-items-center">
      <RegisterForm />
    </main>
  );
}
