"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { LoginRequestSchema, type LoginRequest } from "@shared/contracts";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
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
import { loginAction } from "./action";


/** Предоставляет форму входа в аккаунт по электронной почте и паролю. */
export function LoginForm() {

  const form = useForm<LoginRequest>({
    resolver: valibotResolver(LoginRequestSchema),
    defaultValues: { email: "", password: "" },
  });

  const router = useRouter();

  const onSubmit = async (formData: LoginRequest) => {
    form.clearErrors("root.server");
    const { success, error } = await loginAction(formData);

    if (!success) {
      form.setError("root.server", { message: error.message, type: "server" });
      return;
    }
    // Каких-то дополнительный действий не требуется. Севрер пришлет http-only куки. 
    // С ними может работать только браузер и он их сам установит.
    router.push("/");
    // Нужно сбросить состояние клиентской части некста. Иначе, некоторые подгруженные компоненты
    // могут не обновиться и не использовать авторизованный статус.
    router.refresh();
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
          aria-busy={form.formState.isSubmitting}
          aria-label="Войти"
          disabled={form.formState.isSubmitting}
          type="submit" 
          form="form-login" 
          size='lg'
          className="w-full"
        >
          {form.formState.isSubmitting && <Spinner aria-hidden="true" />}
          Войти
        </Button>
        <FieldDescription>
          Нет аккаунта? <Link href="/app/register">Зарегистрироваться</Link>
        </FieldDescription>
      </CardFooter>
    </Card>
  );
}
