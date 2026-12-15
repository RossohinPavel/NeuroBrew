"use client";

import { RiArrowLeftLine } from "@remixicon/react";
import { useRouter } from "next/navigation";
import { useFormStatus } from "react-dom";
import { Button } from "@/shared/shadcn/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/shadcn/ui/card";
import { Spinner } from "@/shared/shadcn/ui/spinner";
import { logoutAction } from "./action";


/** Предлагает подтвердить выход из аккаунта или вернуться назад. */
export function LogoutForm() {
  const router = useRouter();

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Выход</CardTitle>
        <CardDescription>
          Вы уверены, что хотите выйти из аккаунта?
        </CardDescription>
        <CardAction>
          <Button onClick={() => router.back()} type="button" variant="outline">
            <RiArrowLeftLine aria-hidden="true" data-icon="inline-start" />
            Назад
          </Button>
        </CardAction>
      </CardHeader>
      <CardFooter className="justify-end">
        <form action={logoutAction} className="w-full">
          <LogoutButton />
        </form>
      </CardFooter>
    </Card>
  );
}

/** Показывает состояние отправки формы выхода. */
function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      aria-busy={pending}
      aria-label="Выйти"
      className="w-full"
      disabled={pending}
      size="lg"
      type="submit"
      variant="destructive"
    >
      {pending && <Spinner aria-hidden="true" />}
      Выйти
    </Button>
  );
}
