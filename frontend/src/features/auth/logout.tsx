"use client";

import { RiArrowLeftLine } from "@remixicon/react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useAuth, useAuthFetch } from "@/entities/auth";
import { useWebLogout } from "@/shared/api/generated/endpoints/auth/auth";
import { getGetUserQueryKey } from "@/shared/api/generated/endpoints/user/user";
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


/** Предлагает подтвердить выход из аккаунта или вернуться назад. */
export function LogoutConfirmation() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { clearToken } = useAuth();
  const fetcher = useAuthFetch();

  const { mutate: logout, isPending } = useWebLogout({
    fetch: { credentials: "include" },
    fetcher,
    mutation: {
      onSuccess() {
        clearToken();
        queryClient.removeQueries({ queryKey: getGetUserQueryKey(), exact: true });

        router.replace("/");
      },
    },
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Выход</CardTitle>
        <CardDescription>
          Вы уверены, что хотите выйти из аккаунта?
        </CardDescription>
        <CardAction>
          <Button
            onClick={() => router.back()}
            type="button"
            variant="outline"
          >
            <RiArrowLeftLine
              aria-hidden="true"
              data-icon="inline-start"
            />
            Назад
          </Button>
        </CardAction>
      </CardHeader>
      <CardFooter>
        <Button
          aria-busy={isPending}
          aria-label="Выйти"
          className="w-full"
          disabled={isPending}
          onClick={() => logout()}
          size="lg"
          type="button"
          variant="destructive"
        >
          {isPending && <Spinner aria-hidden="true" />}
          Выйти
        </Button>
      </CardFooter>
    </Card>
  );
}
