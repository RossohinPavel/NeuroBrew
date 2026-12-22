import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_HINT_COOKIE } from "@/entities/auth";
import { LoginForm } from "@/features/auth/login";


export const instant = false;

export default async function Page() {
  const cookieStore = await cookies();

  if (cookieStore.has(SESSION_HINT_COOKIE)) {
    redirect("/");
  }

  return (
    <main className="grid flex-1 place-items-center">
      <LoginForm />
    </main>
  );
}
