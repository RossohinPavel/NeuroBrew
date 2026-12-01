"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { CreateProjectRequestSchema, type CreateProjectRequest } from "@shared/contracts";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/shared/shadcn/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/shared/shadcn/ui/field";
import { Input } from "@/shared/shadcn/ui/input";
import { newProjectAction } from "./action";


/** Показывает форму создания проекта с проверкой имени и ошибками сервера. */
export function NewProjectForm() {
  const router = useRouter();
  const form = useForm<CreateProjectRequest>({
    resolver: valibotResolver(CreateProjectRequestSchema),
    defaultValues: { name: "" },
  });

  const onSubmit = async (formData: CreateProjectRequest) => {
    form.clearErrors("root.server");
    const { success, data, error } = await newProjectAction(formData);

    if (!success) {
      form.setError("root.server", { message: error.message, type: "server" });
      return;
    }

    router.push(`/${encodeURIComponent(data.username)}?tab=projects`);
  };

  return (
    <form
      autoComplete="off"
      id="form-new-project"
      onChange={() => form.clearErrors("root.server")}
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
    >
      <FieldSet>
        <FieldLegend>Новый проект</FieldLegend>
        <FieldDescription>Введите название для создания проекта</FieldDescription>
        <FieldGroup>
          <Controller
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="new-project-name">Название проекта</FieldLabel>
                <Input
                  {...field}
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                  id="new-project-name"
                  placeholder="Название проекта"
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
          <Field>
            <Button disabled={form.formState.isSubmitting} type="submit">
              {form.formState.isSubmitting ? "Создание проекта..." : "Создать проект"}
            </Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
