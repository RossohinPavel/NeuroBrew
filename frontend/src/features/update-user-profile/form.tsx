"use client";

import { Controller, useForm } from "react-hook-form";
import type { GetProfile200 } from "@/shared/api/generated/models";
import { Button } from "@/shared/shadcn/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/shared/shadcn/ui/field";
import { Input } from "@/shared/shadcn/ui/input";
import { Textarea } from "@/shared/shadcn/ui/textarea";
import { updateUserProfileAction } from "./action";


/** Показывает редактируемые поля публичного профиля с текущими значениями. */
export function UpdateUserProfileForm({
  publicProfile,
  className,
}: {
  publicProfile: GetProfile200;
  className?: string;
}) {
  const form = useForm<Omit<GetProfile200, "userId">>({
    defaultValues: {
      name: publicProfile.name ?? "",
      bio: publicProfile.bio ?? "",
      location: publicProfile.location ?? "",
    },
  });

  return (
    <form
      className={className}
      onSubmit={(event) => {
        void form.handleSubmit(updateUserProfileAction)(event);
      }}
    >
      <FieldGroup>
        <Controller
          control={form.control}
          name="name"
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor="user-profile-name">Имя</FieldLabel>
              <Input
                {...field}
                id="user-profile-name"
                type="text"
                value={field.value ?? ""}
              />
              <FieldDescription>Имя, которое увидят другие пользователи.</FieldDescription>
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="bio"
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor="user-profile-bio">О себе</FieldLabel>
              <Textarea {...field} id="user-profile-bio" value={field.value ?? ""} />
              <FieldDescription>Коротко расскажите о себе.</FieldDescription>
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name="location"
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor="user-profile-location">Местоположение</FieldLabel>
              <Input
                {...field}
                id="user-profile-location"
                type="text"
                value={field.value ?? ""}
              />
              <FieldDescription>Укажите город или страну.</FieldDescription>
            </Field>
          )}
        />
        <Field className="justify-end" orientation="horizontal">
          <Button disabled={form.formState.isSubmitting} type="submit">
            Обновить
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
