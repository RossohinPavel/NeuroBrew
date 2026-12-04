"use client";

import { valibotResolver } from "@hookform/resolvers/valibot";
import { RiNumber1 } from "@remixicon/react";
import { CreateProjectRequestSchema, type CreateProjectRequest } from "@shared/contracts";
import { useRouter } from "next/navigation";
import { useLayoutEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/shared/shadcn/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/shared/shadcn/ui/field";
import { Input } from "@/shared/shadcn/ui/input";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/shared/shadcn/ui/trace";
import { newProjectAction } from "./action";


/** Показывает форму создания проекта с проверкой полей и ошибками сервера. */
export function NewProjectForm({ className }: { className?: string }) {
  const router = useRouter();
  const form = useForm<CreateProjectRequest>({
    resolver: valibotResolver(CreateProjectRequestSchema),
    defaultValues: { name: "", description: "" },
  });
  const { reset } = form;

  const onSubmit = async (formData: CreateProjectRequest) => {
    form.clearErrors("root.server");
    const { success, data, error } = await newProjectAction(formData);

    if (!success) {
      form.setError("root.server", { message: error.message, type: "server" });
      return;
    }

    router.push(`/${encodeURIComponent(data.username)}?tab=projects`);
  };

  // Очищает черновик при уходе со страницы, в том числе при её скрытии через Activity.
  useLayoutEffect(() => reset, [reset]);

  return (
    <form
      autoComplete="off"
      className={className}
      id="form-new-project"
      onChange={() => form.clearErrors("root.server")}
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
    >
      <Trace>
        <TraceLine>
          <TraceIcon>
            <RiNumber1 />
          </TraceIcon>
          <TraceTitle>Основное</TraceTitle>
        </TraceLine>
        <TraceCollapsible open onOpenChange={() => {}}>
          <TraceCollapsibleContent>
            <FieldGroup className="gap-6">
              <Controller
                control={form.control}
                name="name"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      className="text-base text-foreground"
                      htmlFor="new-project-name"
                    >
                      Название проекта *
                    </FieldLabel>
                    <Input
                      {...field}
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                      id="new-project-name"
                      required
                      type="text"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                control={form.control}
                name="description"
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel
                      className="text-base text-foreground"
                      htmlFor="new-project-description"
                    >
                      Описание проекта
                    </FieldLabel>
                    <Input
                      {...field}
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                      id="new-project-description"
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
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </Trace>
      <FieldGroup className="mt-5">
        <Field className="justify-end" orientation="horizontal">
          <Button
            disabled={form.formState.isSubmitting}
            type="submit"
          >
            {form.formState.isSubmitting ? "Создание проекта..." : "Создать проект"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
