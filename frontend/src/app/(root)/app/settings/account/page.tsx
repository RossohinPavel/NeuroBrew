import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "@/entities/session";
import { ChangeEmailForm } from "@/features/user/change-email";
import { ChangePasswordForm } from "@/features/user/change-password";
import { ChangeUsernameForm } from "@/features/user/change-username";
import { DeleteUserForm } from "@/features/user/delete";
import { FieldDescription, FieldLegend, FieldSet } from "@/shared/shadcn/ui/field";
import { Separator } from "@/shared/shadcn/ui/separator";


export const instant = false;

/** Показывает настройки аккаунта пользователю с сессией. */
export default async function Page() {
  const cookieStore = await cookies();
  const payload = getPayload(cookieStore);

  if (payload === undefined) {
    redirect("/app/login");
  }

  return (
    <main className="flex-1">
      <FieldSet className="mt-6">
        <FieldLegend>
          <h2 className="text-2xl font-normal">Изменение username</h2>
        </FieldLegend>
        <Separator />
        <FieldDescription>
          Username отображается в профиле и используется в ссылках на ваши проекты.
        </FieldDescription>
        <ChangeUsernameForm />
      </FieldSet>
      <FieldSet className="mt-10">
        <FieldLegend>
          <h2 className="text-2xl font-normal">Изменение email</h2>
        </FieldLegend>
        <Separator />
        <FieldDescription>
          Измените email, привязанный к вашему аккаунту. Учтите, это ваш основной способ входа.
        </FieldDescription>
        <ChangeEmailForm />
      </FieldSet>
      <FieldSet className="mt-10">
        <FieldLegend>
          <h2 className="text-2xl font-normal">Изменение пароля</h2>
        </FieldLegend>
        <Separator />
        <FieldDescription>
          Обновите пароль для входа в аккаунт.
        </FieldDescription>
        <ChangePasswordForm />
      </FieldSet>
      <FieldSet className="mt-10">
        <FieldLegend>
          <h2 className="text-2xl font-normal text-destructive">Удаление аккаунта</h2>
        </FieldLegend>
        <Separator />
        <FieldDescription>
          Удаление аккаунта приведёт к потере доступа к нему и удалению всех связанных данных.
        </FieldDescription>
        <DeleteUserForm />
      </FieldSet>
    </main>
  );
}
