"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { useAuth } from "@/entities/auth";
import { useWebRegister } from "@/shared/api/generated/endpoints/auth/auth";
import { Button } from "@/shared/shadcn/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/shadcn/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/shared/shadcn/ui/field";
import { Input } from "@/shared/shadcn/ui/input";
import { Spinner } from "@/shared/shadcn/ui/spinner";
import { RegisterFormSchema, type RegisterFormData } from "./schema";


/** Предоставляет форму создания нового аккаунта. */
export function RegisterForm() {
  const router = useRouter();
  const { setToken } = useAuth();
  const form = useForm<RegisterFormData>({
    resolver: valibotResolver(RegisterFormSchema),
    defaultValues: {
      email: "",
      password: "",
      passwordConfirmation: "",
      username: "",
    },
  });

  const { mutate: register, isPending } = useWebRegister({
    fetch: { credentials: "include" },
    mutation: {
      onSuccess(token) {
        setToken(token);
        router.replace("/");
      },
      onError(error) {
        form.setError("root.server", {
          type: "server",
          message: error.info?.message ?? "Не удалось создать аккаунт.",
        });
      },
    },
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Регистрация</CardTitle>
        <CardDescription>
          Введите данные для создания аккаунта
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          autoComplete="off"
          id="form-register"
          method="post"
          onSubmit={(event) => {
            void form.handleSubmit(({ email, password, username }) => {
              form.clearErrors("root.server");
              register({ data: { email, password, username } });
            })(event);
          }}
        >
          <FieldGroup>
            <Controller
              control={form.control}
              name="email"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    id={field.name}
                    placeholder="email@example.com"
                    required
                    type="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <FieldSeparator />
            <Controller
              control={form.control}
              name="password"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Пароль</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                    id={field.name}
                    placeholder="Пароль"
                    required
                    type="password"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              control={form.control}
              name="passwordConfirmation"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>
                    Повторите пароль
                  </FieldLabel>
                  <Input
                    {...field}
                    autoComplete="new-password"
                    aria-invalid={fieldState.invalid}
                    id={field.name}
                    placeholder="Повторите пароль"
                    required
                    type="password"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <FieldSeparator />
            <Controller
              control={form.control}
              name="username"
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Имя пользователя</FieldLabel>
                  <Input
                    {...field}
                    autoComplete="off"
                    aria-invalid={fieldState.invalid}
                    id={field.name}
                    placeholder="Имя пользователя"
                    required
                    type="text"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            {form.formState.errors.root?.server && (
              <FieldError errors={[form.formState.errors.root.server]} />
            )}
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="justify-end">
        <Button
          aria-busy={isPending}
          aria-label="Создать аккаунт"
          className="w-full"
          disabled={isPending}
          form="form-register"
          size="lg"
          type="submit"
        >
          {isPending && <Spinner aria-hidden="true" />}
          Создать аккаунт
        </Button>
      </CardFooter>
    </Card>
  );
}
