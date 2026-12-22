"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { LoginRequestSchema, type LoginRequest } from "@shared/contracts";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { useAuth } from "@/entities/auth";
import { useWebLogin } from "@/shared/api/generated/endpoints/auth/auth";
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
  FieldDescription, 
  FieldError, 
  FieldGroup, 
  FieldLabel, 
} from "@/shared/shadcn/ui/field";
import { Input } from "@/shared/shadcn/ui/input";
import { Spinner } from "@/shared/shadcn/ui/spinner";


/** Предоставляет форму входа в аккаунт по электронной почте и паролю. */
export function LoginForm() {
  const router = useRouter();
  const { setToken } = useAuth();
  const form = useForm<LoginRequest>({
    resolver: valibotResolver(LoginRequestSchema),
    defaultValues: { email: "", password: "" },
  });

  const { mutate: login, isPending } = useWebLogin({
    fetch: { credentials: "include" },
    mutation: {
      onSuccess(token) {
        setToken(token);
        router.replace("/");
      },
      onError(error) {
        form.setError("root.server", {
          type: "server",
          message: error.info?.message ?? "Не удалось войти.",
        });
      },
    },
  });

  const onSubmit = (data: LoginRequest) => {
    form.clearErrors("root.server");
    login({ data });
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          Введите ваши данные для входа в аккаунт
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form 
          id="form-login"
          method="post"
          onSubmit={(event) => {
            void form.handleSubmit(onSubmit)(event);
          }} 
        >
          <FieldGroup>
            <Controller 
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input 
                    {...field}
                    id={field.name}
                    type="email"
                    placeholder="email@example.com"
                    aria-invalid={fieldState.invalid}
                    required
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller 
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="password">Пароль</FieldLabel>
                  <Input 
                    {...field}
                    id={field.name}
                    type="password"
                    placeholder="Пароль"
                    aria-invalid={fieldState.invalid}
                    required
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
      <CardFooter className="flex-col gap-4">
        <Button 
          aria-busy={isPending}
          aria-label="Войти"
          disabled={isPending}
          type="submit" 
          form="form-login" 
          size='lg'
          className="w-full"
        >
          {isPending && <Spinner aria-hidden="true" />}
          Войти
        </Button>
        <FieldDescription>
          Нет аккаунта? <Link href="/app/register">Зарегистрироваться</Link>
        </FieldDescription>
      </CardFooter>
    </Card>
  );
}
