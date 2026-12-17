import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as session from "@/entities/session";
import { RegisterForm } from "@/features/auth/register";


export const instant = false;

/** Показывает форму регистрации гостям и перенаправляет пользователей с сессией. */
export default async function Page() {
  const cookieStore = await cookies();

  if (session.has(cookieStore)) {
    redirect("/");
  }

  return (
    <main className="grid flex-1 place-items-center">
      <RegisterForm />
    </main>
  );
}
